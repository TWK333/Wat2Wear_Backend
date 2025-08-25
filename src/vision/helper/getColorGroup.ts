import namer from 'color-namer';

const getColorGroup = (rgb: { red: number; green: number; blue: number }) => {
  const colorString = `rgb(${rgb.red}, ${rgb.green}, ${rgb.blue})`;
  const colorName = namer(colorString).basic[0].name ?? 'unknown';

  return colorName;
};

export default getColorGroup;
