import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

export const getMyTeam = async (req, res) => {
  try {
    const managerId = req.user.id;

    const employees = await prisma.employee.findMany({
      where: {
        managerId,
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
      employees,
    });
  } catch (error) {
    console.error(error);

    res.status(500).json({
      success: false,
      message: "Server Error",
    });
  }
};

export const getActiveCycles = async (req, res) => {
  try {
    const cycles = await prisma.feedbackCycle.findMany({
      where: {
        isClosed: false,
      },
    });

    res.json({
      success: true,
      cycles,
    });
  } catch (error) {
    console.error(error);

    res.status(500).json({
      success: false,
      message: "Server Error",
    });
  }
};

export const submitFeedback = async (req, res) => {
  try {
    const managerId = req.user.id;

    const {
      cycleId,
      employeeId,
      ownershipScore,
      ownershipComment,
      communicationScore,
      communicationComment,
      qualityScore,
      qualityComment,
      teamworkScore,
      teamworkComment,
      initiativeScore,
      initiativeComment,
      overallComment,
    } = req.body;

    const cycle = await prisma.feedbackCycle.findUnique({
      where: {
        id: cycleId,
      },
    });

    if (!cycle) {
      return res.status(404).json({
        success: false,
        message: "Feedback cycle not found",
      });
    }

    if (cycle.isClosed) {
      return res.status(400).json({
        success: false,
        message: "Feedback cycle is closed",
      });
    }

    const feedback = await prisma.feedback.create({
      data: {
        cycleId,
        managerId,
        employeeId,
        ownershipScore,
        ownershipComment,
        communicationScore,
        communicationComment,
        qualityScore,
        qualityComment,
        teamworkScore,
        teamworkComment,
        initiativeScore,
        initiativeComment,
        overallComment,
      },
    });

    res.status(201).json({
      success: true,
      message: "Feedback submitted successfully",
      feedback,
    });
  } catch (error) {
    console.error(error);

    res.status(500).json({
      success: false,
      message: "Server Error",
    });
  }
};