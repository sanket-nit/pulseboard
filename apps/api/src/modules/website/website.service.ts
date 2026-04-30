import prismaClient from "store/config";

export const createWebsiteInDB = async (data: { url: string }) => {
  const website = await prismaClient.website.create({
    data: {
      url: data.url,
    },
  });

  return website;
};
