
import torch
from diffusers import StableDiffusionXLPipeline


MODEL_ID = "segmind/SSD-1B"


print("Loading FindFusion AI model...")


pipe = StableDiffusionXLPipeline.from_pretrained(
    MODEL_ID,
    torch_dtype=torch.float16,
    variant="fp16",
)


pipe.enable_model_cpu_offload()
pipe.enable_attention_slicing()


print("FindFusion AI model loaded successfully!")


def generate_item_image(description, category="", color=""):

    prompt = f"""
    Realistic photo of {description}.
    Category: {category}.
    Color: {color}.
    Simple neutral background.
    Natural lighting.
    Sharp details.
    No people.
    No text.
    No watermark.
    """

    print("Generating image...")
    print("Prompt:")
    print(prompt)


    image = pipe(
        prompt=prompt,
        height=512,
        width=512,
        num_inference_steps=20,
        guidance_scale=7.5,
    ).images[0]


    return image

