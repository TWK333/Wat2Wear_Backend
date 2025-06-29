# main.py
import os
from fastapi import FastAPI, File, UploadFile
from fastapi.responses import Response
from rembg import remove, new_session


app = FastAPI()


session = new_session(model_name="u2netp")

@app.post("/remove-bg")
async def remove_bg(file: UploadFile = File(...)):
    try:
        image_bytes = await file.read()
        result = remove(image_bytes, session=session)
        return Response(content=result, media_type="image/png")
    except Exception as e:
        return Response(content=f"Error: {str(e)}", status_code=500)

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=5000)