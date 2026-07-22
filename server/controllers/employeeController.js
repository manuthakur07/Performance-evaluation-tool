import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

export const employeeDashboard = async (req, res) => {
  try {
    const employee = await prisma.employee.findUnique({
      where: {
        id: req.user.id,
      },
      select: {
        id: true,
        name: true,
        email: true,
        role: true,
      },
    });

    res.json({
      success: true,
      message: "Welcome Employee Dashboard",
      employee,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

export const getMyFeedback = async (req, res) => {
  try {
    const feedback = await prisma.feedback.findMany({
      where: {
        employeeId: req.user.id,
      },
      include: {
        cycle: true,
        manager: {
          select: {
            id: true,
            name: true,
            email: true,
          },
        },
      },
    });

    res.json({
      success: true,
      feedback,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};