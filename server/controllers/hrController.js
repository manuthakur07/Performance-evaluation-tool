export const hrDashboard = async (req, res) => {
  try {
    const employees = await prisma.employee.count({
      where: {
        role: "EMPLOYEE",
      },
    });

    const managers = await prisma.employee.count({
      where: {
        role: "MANAGER",
      },
    });

    const activeCycles = await prisma.feedbackCycle.count({
      where: {
        isClosed: false,
      },
    });

    res.json({
      success: true,
      employees,
      managers,
      activeCycles,
    });
  } catch (error) {
    console.error(error);

    res.status(500).json({
      success: false,
      message: "Server Error",
    });
  }
};

import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

export const createFeedbackCycle = async (req, res) => {
  try {
    const { month, year, companyId } = req.body;

    const cycle = await prisma.feedbackCycle.create({
      data: {
        month,
        year,
        companyId,
      },
    });

    res.status(201).json({
      success: true,
      message: "Feedback cycle created successfully",
      cycle,
    });
  } catch (error) {
    console.error(error);

    res.status(500).json({
      success: false,
      message: "Server Error",
    });
  }
};

export const getFeedbackCycles = async (req, res) => {
  try {
    const cycles = await prisma.feedbackCycle.findMany({
      orderBy: {
        createdAt: "desc",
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

export const closeFeedbackCycle = async (req, res) => {
  try {
    const { id } = req.params;

    const cycle = await prisma.feedbackCycle.update({
      where: {
        id: Number(id),
      },
      data: {
        isClosed: true,
      },
    });

    res.json({
      success: true,
      message: "Feedback cycle closed successfully",
      cycle,
    });
  } catch (error) {
    console.error(error);

    res.status(500).json({
      success: false,
      message: "Server Error",
    });
  }
};