# import torch
# from PIL import Image
# import requests
# from io import BytesIO
# from transformers import VisionEncoderDecoderModel, ViTImageProcessor, AutoTokenizer

# # Load the model, processor, and tokenizer
# model = VisionEncoderDecoderModel.from_pretrained("nlpconnect/vit-gpt2-image-captioning")
# feature_extractor = ViTImageProcessor.from_pretrained("nlpconnect/vit-gpt2-image-captioning")
# tokenizer = AutoTokenizer.from_pretrained("nlpconnect/vit-gpt2-image-captioning")

# # Check if CUDA is available and move the model to the appropriate device
# device = torch.device("cuda" if torch.cuda.is_available() else "cpu")
# model.to(device)

# # Define generation parameters
# max_length = 16
# num_beams = 4
# gen_kwargs = {"max_length": max_length, "num_beams": num_beams}

# # Function to process the image URL and predict the caption
# def predict_step(image_urls):
#     images = []
#     for image_url in image_urls:
#         # Fetch image from the URL
#         response = requests.get(image_url)
#         i_image = Image.open(BytesIO(response.content))
        
#         if i_image.mode != "RGB":
#             i_image = i_image.convert(mode="RGB")
        
#         images.append(i_image)

#     # Preprocess the image and move the tensor to the right device
#     pixel_values = feature_extractor(images=images, return_tensors="pt").pixel_values
#     pixel_values = pixel_values.to(device)

#     # Generate the caption using the model
#     # Ensure the attention mask is properly passed
#     attention_mask = torch.ones(pixel_values.shape, device=device)  # Masking for the entire sequence
#     output_ids = model.generate(pixel_values, attention_mask=attention_mask, **gen_kwargs)

#     # Decode the generated output ids into readable text
#     preds = tokenizer.batch_decode(output_ids, skip_special_tokens=True)
#     preds = [pred.strip() for pred in preds]
#     return preds

# # Test with an image URL
# result = predict_step(['https://i.ytimg.com/vi/WxICuXBySk8/hq720.jpg?sqp=-oaymwEhCK4FEIIDSFryq4qpAxMIARUAAAAAGAElAADIQj0AgKJD&rs=AOn4CLCChLzCEM4alz4rRxGex9k-_uFtLA'])
# print(result)
import torch
from transformers import BlipForConditionalGeneration, BlipProcessor, GPT2Tokenizer, GPT2LMHeadModel

# Ensure the code runs safely with multiprocessing
if __name__ == "__main__":
    # Device configuration
    device = torch.device("cuda" if torch.cuda.is_available() else "cpu")

    # Model setup
    blip_model_name = "Salesforce/blip-image-captioning-base"
    try:
        # Load BLIP model and processor
        blip_model = BlipForConditionalGeneration.from_pretrained(
            blip_model_name,
            cache_dir="./model_cache",  # Optional: Local cache directory
            force_download=True,
        ).to(device)
        blip_processor = BlipProcessor.from_pretrained(blip_model_name)
    except Exception as e:
        print(f"Error loading BLIP model: {e}")
        exit()

    # Load GPT-2 model and tokenizer
    gpt_tokenizer = GPT2Tokenizer.from_pretrained("gpt2")
    gpt_model = GPT2LMHeadModel.from_pretrained("gpt2").to(device)

    # Add padding token to GPT-2 tokenizer
    if gpt_tokenizer.pad_token is None:
        gpt_tokenizer.add_special_tokens({"pad_token": "[PAD]"})
        gpt_model.resize_token_embeddings(len(gpt_tokenizer))  # Resize embeddings

    def generate_caption_with_blip(image_url):
        """
        Generate a base caption for an image using BLIP.
        """
        inputs = blip_processor(images=image_url, return_tensors="pt").to(device)
        output = blip_model.generate(**inputs)
        caption = blip_processor.decode(output[0], skip_special_tokens=True)
        return caption

    def refine_caption(base_caption, context):
        """
        Refine the base caption using GPT-2 with additional context.
        """
        prompt = f"{base_caption} Context: {context}"
        inputs = gpt_tokenizer(prompt, return_tensors="pt", padding=True, truncation=True).to(device)
        outputs = gpt_model.generate(inputs["input_ids"], max_length=50, num_return_sequences=1)
        refined_caption = gpt_tokenizer.decode(outputs[0], skip_special_tokens=True)
        return refined_caption

    def generate_social_media_caption(image_url, context):
        """
        Main function to generate and refine a social media caption.
        """
        # Generate a base caption using BLIP
        base_caption = generate_caption_with_blip(image_url)
        print(f"Base Caption: {base_caption}")

        # Refine the caption using GPT-2
        refined_caption = refine_caption(base_caption, context)
        return refined_caption

    # Example usage
    try:
        image_url = "https://i.ytimg.com/vi/WxICuXBySk8/hq720.jpg?sqp=-oaymwEhCK4FEIIDSFryq4qpAxMIARUAAAAAGAElAADIQj0AgKJD&rs=AOn4CLCChLzCEM4alz4rRxGex9k-_uFtLA"  # Replace with your image URL
        context = "This image promotes sustainability and eco-friendly practices."
        caption = generate_social_media_caption(image_url, context)
        print(f"Refined Caption: {caption}")
    except Exception as e:
        print(f"An error occurred: {e}")
