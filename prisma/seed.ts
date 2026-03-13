import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

async function main() {
  await prisma.plan.upsert({
    where: { slug: "free" },
    update: {
      name: "Starter",
      priceMonthly: 0,
      analysisLimit: 10,
      features: [
        "Até 10 análises por mês",
        "Leitura OCR com revisão manual",
        "Risk Score e distribuição por faixas",
      ],
    },
    create: {
      slug: "free",
      name: "Starter",
      priceMonthly: 0,
      analysisLimit: 10,
      features: [
        "Até 10 análises por mês",
        "Leitura OCR com revisão manual",
        "Risk Score e distribuição por faixas",
      ],
    },
  });

  await prisma.plan.upsert({
    where: { slug: "premium" },
    update: {
      name: "Premium",
      priceMonthly: 49,
      analysisLimit: null,
      features: [
        "Análises ilimitadas",
        "Histórico completo",
        "Simulações detalhadas",
      ],
    },
    create: {
      slug: "premium",
      name: "Premium",
      priceMonthly: 49,
      analysisLimit: null,
      features: [
        "Análises ilimitadas",
        "Histórico completo",
        "Simulações detalhadas",
      ],
    },
  });

  await prisma.plan.upsert({
    where: { slug: "team" },
    update: {
      name: "Team",
      priceMonthly: 129,
      analysisLimit: null,
      features: [
        "Múltiplos usuários",
        "Painel admin avançado",
        "Suporte dedicado",
      ],
    },
    create: {
      slug: "team",
      name: "Team",
      priceMonthly: 129,
      analysisLimit: null,
      features: [
        "Múltiplos usuários",
        "Painel admin avançado",
        "Suporte dedicado",
      ],
    },
  });
}

main()
  .then(async () => {
    await prisma.$disconnect();
  })
  .catch(async (error) => {
    console.error(error);
    await prisma.$disconnect();
    process.exit(1);
  });

