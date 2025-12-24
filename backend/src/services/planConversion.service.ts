export const convertDWGtoAssets = async (filePath: string) => {
  return {
    pngUrl: `/uploads/${Date.now()}_plan.png`,
    jsonUrl: `/uploads/${Date.now()}_plan.json`,
  };
};
