import { HfInference } from '@huggingface/inference';
import { validatePrompt, validateImageCount, validateSize } from '../../../lib/validate';
import { SIZE_OPTIONS } from '../../../lib/sizeMap';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

const hf = new HfInference(process.env.HUGGINGFACE_API_KEY);

const MODEL_CAPS = {
  'stabilityai/stable-diffusion-xl-base-1.0': {
    supportsNumImages: false,
    widthMultiple: 64, heightMultiple: 64,
    minW: 512, minH: 512, maxW: 1536, maxH: 1536,
    defaultSteps: 20, minSteps: 10, maxSteps: 50,
    defaultGuidance: 7.5, minGuidance: 1, maxGuidance: 12,
  },
  'stabilityai/stable-diffusion-2': {
    supportsNumImages: false,
    widthMultiple: 8, heightMultiple: 8,
    minW: 256, minH: 256, maxW: 1024, maxH: 1024,
    defaultSteps: 28, minSteps: 10, maxSteps: 60,
    defaultGuidance: 7.0, minGuidance: 1, maxGuidance: 12,
  },
  'runwayml/stable-diffusion-v1-5': {
    supportsNumImages: false,
    widthMultiple: 8, heightMultiple: 8,
    minW: 256, minH: 256, maxW: 1024, maxH: 1024,
    defaultSteps: 24, minSteps: 10, maxSteps: 60,
    defaultGuidance: 7.5, minGuidance: 1, maxGuidance: 12,
  }
};

const FALLBACK_MODEL = 'stabilityai/stable-diffusion-xl-base-1.0';

const clamp = (v, min, max) => Math.max(min, Math.min(max, v));
const snap = (v, mult) => Math.round(v / mult) * mult;
const rndSeed = () => Math.floor(Math.random() * 1e9);

function getCaps(model) {
  return MODEL_CAPS[model] || MODEL_CAPS[FALLBACK_MODEL];
}

function normalizeSize(model, width, height) {
  const caps = getCaps(model);
  const w1 = snap(width, caps.widthMultiple);
  const h1 = snap(height, caps.heightMultiple);
  return {
    width: clamp(w1, caps.minW, caps.maxW),
    height: clamp(h1, caps.minH, caps.maxH),
  };
}

function normalizeSteps(model, steps) {
  const caps = getCaps(model);
  if (!steps) return caps.defaultSteps;
  return clamp(steps, caps.minSteps, caps.maxSteps);
}

function normalizeGuidance(model, guidance) {
  const caps = getCaps(model);
  if (guidance == null) return caps.defaultGuidance;
  return clamp(guidance, caps.minGuidance, caps.maxGuidance);
}

function getDimsFromSizeValue(sizeValue) {
  const sizeOption = SIZE_OPTIONS.find(o => o.value === sizeValue);
  if (!sizeOption) return { width: 768, height: 768 };
  return { width: sizeOption.width, height: sizeOption.height };
}

async function callHFOnce({ model, prompt, negativePrompt, width, height, steps, guidance, seed }) {
  const res = await hf.textToImage({
    model,
    inputs: prompt,
    parameters: {
      negative_prompt: negativePrompt || undefined,
      width,
      height,
      num_inference_steps: steps,
      guidance_scale: guidance,
      seed,
    },
  });
  const arr = await res.arrayBuffer();
  const base64 = Buffer.from(arr).toString('base64');
  return `data:image/png;base64,${base64}`;
}

async function callWithRetry(fn, retries = 2, delayMs = 1200) {
  let lastErr;
  for (let i = 0; i <= retries; i++) {
    try {
      return await fn();
    } catch (err) {
      lastErr = err;
      const msg = String(err?.message || err);
      if (!msg.includes('503') && !msg.toLowerCase().includes('warming')) break;
      if (i < retries) await new Promise(r => setTimeout(r, delayMs));
    }
  }
  throw lastErr;
}

export async function POST(request) {
  try {
    const body = await request.json();
    const {
      prompt,
      model: reqModel,
      imageCount,
      size,
      steps,
      guidance,
      seed,
      negativePrompt,
    } = body || {};

    const v1 = validatePrompt(prompt);
    if (!v1.isValid) return Response.json({ error: v1.error }, { status: 400 });

    const v2 = validateImageCount(imageCount);
    if (!v2.isValid) return Response.json({ error: v2.error }, { status: 400 });

    const v3 = validateSize(size);
    if (!v3.isValid) return Response.json({ error: v3.error }, { status: 400 });

    const model = reqModel && MODEL_CAPS[reqModel] ? reqModel : FALLBACK_MODEL;
    const caps = getCaps(model);

    const rawDims = getDimsFromSizeValue(size);
    const { width, height } = normalizeSize(model, rawDims.width, rawDims.height);
    const finalSteps = normalizeSteps(model, Number(steps));
    const finalGuidance = normalizeGuidance(model, guidance == null ? undefined : Number(guidance));
    const count = clamp(Number(imageCount), 1, 4);

    const images = [];

    const tasks = Array.from({ length: count }, (_, i) =>
      callWithRetry(() =>
        callHFOnce({
          model,
          prompt,
          negativePrompt,
          width,
          height,
          steps: finalSteps,
          guidance: finalGuidance,
          seed: (seed ?? rndSeed()) + i,
        })
      )
    );

    const results = await Promise.allSettled(tasks);
    results.forEach((r, i) => {
      if (r.status === 'fulfilled') {
        images.push({
          id: `img_${Date.now()}_${i}`,
          dataUrl: r.value,
          prompt,
        });
      }
    });

    if (!images.length) {
      return Response.json({ error: 'Failed to generate any images' }, { status: 502 });
    }

    return Response.json({
      images,
      meta: { model, width, height, steps: finalSteps, guidance: finalGuidance, count }
    });
  } catch (error) {
    console.error('API Error:', error);
    return Response.json({ error: 'Internal server error' }, { status: 500 });
  }
}
