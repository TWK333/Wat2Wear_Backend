import getColorGroup from './getColorGroup';

interface VisionData {
  object: string;
  label: string;
  color: string;
}

const extractVisionData = (
  detectedObjects,
  detectedLabels,
  detectedColors,
): any => {
  const extractedData: VisionData[] = [];

  if (!detectedObjects || !detectedLabels || !detectedColors) {
    return extractedData;
  }

  detectedObjects.forEach((object, index) => {
    extractedData.push({
      object: object.name,
      label:
        detectedLabels[index]
          ?.map((labelObject) => labelObject.label)
          .join('|') || '',
      color: getColorGroup(
        detectedColors[index]?.color ?? { r: 0, g: 0, b: 0 },
      ),
    });
  });
  return extractedData;
};

export default extractVisionData;

// The extracted format:
// [
//     {
//         object: Hat
//         label: Hat|Cap|Baseball Cap|Cricket Cap,
//         color: black
//     },
//     {
//         object: Dress
//         label: Dress,
//         color: red
//     },
// ]
