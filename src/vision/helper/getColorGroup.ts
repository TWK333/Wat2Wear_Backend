import namer from 'color-namer';

const getColorGroup = (rgb: { r: number; g: number; b: number }) => {
  const colorName = namer(rgb).basic[0].name ?? 'unknown';

  return colorName;
};

export default getColorGroup;
