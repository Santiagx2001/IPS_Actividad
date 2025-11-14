import { Request, Response } from "express";
import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

// ------------------ GET TODOS LOS ESPECIALISTAS EN LA HOME PAGE------------------
export const getAllProfessionalsHomePage = async (_req: Request, res: Response) => {
  try {
    const allprofessionals = await prisma.specialist.findMany({
      include: {
        spec_data: true,
        User: {
          include: {
            credential_users: true,
            userReviewsReceived: true,
          },
        },
        SpecialistHasSpecialty: {
          include: {
            Specialty: true,
          },
        },
        Appointments: {
          orderBy: {
            appoint_finish: "desc",
          },
        },
      },
    });

    // Log temporal para depuración
    allprofessionals.forEach((pro, idx) => {
      console.log(`Especialista #${idx + 1} (${pro.User.firstname} ${pro.User.lastname}) reviews:`, pro.User.userReviewsReceived);
    });

    const response = await Promise.all(
      allprofessionals.map(async (pro) => {
        const reviews = pro.User.userReviewsReceived || [];
        const avgRating =
          reviews.length > 0
            ? parseFloat(
                (
                  reviews.reduce((sum, r) => sum + r.rating, 0) / reviews.length
                ).toFixed(2)
              )
            : 0;

        return {
          id: pro.id,
          userId: pro.User.id,
          name: `${pro.User.firstname} ${pro.User.lastname}`,
          email: pro.User.credential_users.email,
          specialties: pro.SpecialistHasSpecialty.map((shs) => ({
            id: shs.Specialty.id,
            name: shs.Specialty.name,
            price: shs.Specialty.price,
            duration: shs.Specialty.duration,
          })),
          biography: pro.spec_data.biography,
          picture: pro.spec_data.picture,
          experience: pro.spec_data.working_experience,
          consultations: pro.spec_data.consultations,
          rating: Number(avgRating),
          status: pro.User.status,
          schedule: {
            start: pro.spec_data.workStartSchedule,
            end: pro.spec_data.workEndSchedule,
          },
          lastAppointment:
            pro.Appointments[0]?.appoint_finish?.toISOString().split("T")[0] ||
            null,
          joinDate: pro.spec_data.joinDate.toISOString().split("T")[0],
        };
      })
    );

    res.json(response);
  } catch (error) {
    console.error("Error al obtener especialistas:", error);
    res.status(500).json({ error: "Error interno del servidor" });
  }
};

export default getAllProfessionalsHomePage;