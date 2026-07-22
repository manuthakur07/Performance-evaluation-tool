import { PrismaClient } from "@prisma/client";
import bcrypt from "bcrypt";

const prisma = new PrismaClient();

async function main() {
  const password = await bcrypt.hash("123456", 10);

  // ==========================
  // Company 1 - Ashoka Textiles
  // ==========================

  const company1 = await prisma.company.create({
    data: {
      name: "Ashoka Textiles",
    },
  });

  // HR
  await prisma.employee.create({
    data: {
      name: "Kavita",
      email: "kavita@sowaka.com",
      password,
      role: "HR",
      companyId: company1.id,
    },
  });

  // Senior Manager (Rohan)
  const rohan = await prisma.employee.create({
    data: {
      name: "Rohan",
      email: "rohan@ashoka.com",
      password,
      role: "MANAGER",
      companyId: company1.id,
    },
  });

  // Priya reports to Rohan
  const priya = await prisma.employee.create({
    data: {
      name: "Priya",
      email: "priya@sowaka.com",
      password,
      role: "MANAGER",
      companyId: company1.id,
      managerId: rohan.id,
    },
  });

  // Priya's Team
  await prisma.employee.createMany({
    data: [
      {
        name: "Aman",
        email: "aman@sowaka.com",
        password,
        role: "EMPLOYEE",
        companyId: company1.id,
        managerId: priya.id,
      },
      {
        name: "Rahul",
        email: "rahul@sowaka.com",
        password,
        role: "EMPLOYEE",
        companyId: company1.id,
        managerId: priya.id,
      },
      {
        name: "Neha",
        email: "neha@sowaka.com",
        password,
        role: "EMPLOYEE",
        companyId: company1.id,
        managerId: priya.id,
      },
    ],
  });

  // ==========================
  // Company 2 - Bright Path Consulting
  // ==========================

  const company2 = await prisma.company.create({
    data: {
      name: "Bright Path Consulting",
    },
  });

  // Founder (acts as manager)
  const founder = await prisma.employee.create({
    data: {
      name: "Ankit",
      email: "ankit@brightpath.com",
      password,
      role: "MANAGER",
      companyId: company2.id,
    },
  });

  await prisma.employee.createMany({
    data: [
      {
        name: "Aisha",
        email: "aisha@brightpath.com",
        password,
        role: "EMPLOYEE",
        companyId: company2.id,
        managerId: founder.id,
      },
      {
        name: "Rohit",
        email: "rohit@brightpath.com",
        password,
        role: "EMPLOYEE",
        companyId: company2.id,
        managerId: founder.id,
      },
      {
        name: "Simran",
        email: "simran@brightpath.com",
        password,
        role: "EMPLOYEE",
        companyId: company2.id,
        managerId: founder.id,
      },
      {
        name: "Karan",
        email: "karan@brightpath.com",
        password,
        role: "EMPLOYEE",
        companyId: company2.id,
        managerId: founder.id,
      },
      {
        name: "Megha",
        email: "megha@brightpath.com",
        password,
        role: "EMPLOYEE",
        companyId: company2.id,
        managerId: founder.id,
      },
      {
        name: "Varun",
        email: "varun@brightpath.com",
        password,
        role: "EMPLOYEE",
        companyId: company2.id,
        managerId: founder.id,
      },
      {
        name: "Pooja",
        email: "pooja@brightpath.com",
        password,
        role: "EMPLOYEE",
        companyId: company2.id,
        managerId: founder.id,
      },
      {
        name: "Nikhil",
        email: "nikhil@brightpath.com",
        password,
        role: "EMPLOYEE",
        companyId: company2.id,
        managerId: founder.id,
      },
    ],
  });

  console.log("✅ Seed Completed Successfully");
}

main()
  .catch((error) => {
    console.error(error);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });