import { Inject, Injectable } from '@nestjs/common';
import * as vision from '@google-cloud/vision';
import extractVisionData from './helper/extractVisionData';
import { handleErrorResponse } from '../helper/errorResponse';

@Injectable()
export class VisionService {
  constructor(
    @Inject('VISION') private readonly client: vision.ImageAnnotatorClient,
  ) {}

  async imageRecognition(image: Express.Multer.File[]) {
    try {
      const detectedObjects = await this.detectObjectsFromBuffer(image);
      const detectedLabels = await this.detectLabelsFromBuffer(image);
      const detectedColors = await this.detectColorsFromBuffer(image);

      return extractVisionData(detectedObjects, detectedLabels, detectedColors);
    } catch (error) {
      handleErrorResponse(error);
    }
  }

  private async detectObjectsFromBuffer(image: Express.Multer.File[]) {
    try {
      const detectedObjects = await Promise.all(
        image.map(async (file) => {
          const [result] = await this.client.objectLocalization!({
            image: { content: file.buffer },
          });

          return {
            name: result.localizedObjectAnnotations?.[0].name, // Due to the first detected object is the most relevant
            // score: result.localizedObjectAnnotations?.[0].score,     // Temporarily no needed
          };
        }),
      );

      return detectedObjects;
    } catch (error) {
      return handleErrorResponse(error);
    }
  }

  private async detectLabelsFromBuffer(image: Express.Multer.File[]) {
    try {
      const labels = await Promise.all(
        image.map(async (file) => {
          const [result] = await this.client.labelDetection({
            image: { content: file.buffer },
          });

          return result.labelAnnotations?.map((labelObject) => ({
            label: labelObject.description,
            // score: labelObject.score, // Temporarily no needed
          }));
        }),
      );

      return labels;
    } catch (error) {
      return handleErrorResponse(error);
    }
  }

  private async detectColorsFromBuffer(image: Express.Multer.File[]) {
    try {
      const colors = await Promise.all(
        image.map(async (file) => {
          const [result] = await this.client.imageProperties({
            image: { content: file.buffer },
          });

          return {
            color:
              result.imagePropertiesAnnotation?.dominantColors?.colors?.[0]
                .color,
            // score: result.imagePropertiesAnnotation?.dominantColors?.colors?.[0].score, // Temporarily no needed
          };
        }),
      );
      return colors;
    } catch (error) {
      return handleErrorResponse(error);
    }
  }
}
