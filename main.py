from google import genai
from google.genai import types
from PIL import Image
from io import BytesIO

# Authenticate and initialize
client = genai.Client(api_key="AIzaSyBHQ2dhIx7ERHFiS1kOWLr60X13mRexjVA")

prompt = "Generate an image of a modern robot holding a glowing red skateboard."

# Generate image using Gemini
response = client.models.generate_content(
    model="gemini-2.5-flash-image-preview",
    contents=[prompt],
)

# Save image result
for part in response.candidates.content.parts:
    if part.inline_data is not None:
        image = Image.open(BytesIO(part.inline_data.data))
        image.save("generated_image.png")
        print("Image saved as generated_image.png")
    elif part.text is not None:
        print("Model Response:", part.text)
