//src/admin/specialties/repositories/specialty.repository.ts

import prisma from "../../../shared/prisma/client";

export const getAllSpecialtiesRepository = async () => {
  return await prisma.specialty.findMany({
    orderBy:{
      id: 'asc',
    }
  });
};
