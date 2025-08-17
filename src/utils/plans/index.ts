
export type PlanDetailProps = {
    maxServices: number;
}

export type PlanProps = {
    BASIC: PlanDetailProps;
    PROFISSIONAL: PlanDetailProps;
}

export const PLANS: PlanProps = {
    BASIC: {
        maxServices: 3
    }, 
    PROFISSIONAL: {
        maxServices: 50
    }
}

export const subscriptionPlans = [
    {
        id: "BASIC",
        name: "Basic",
        description: "Perfeito para clínicas menores",
        oldPrice: "R$97,90",
        price: "27,90",
        features: [
            `Até ${PLANS["BASIC"].maxServices} serviços`,
            `Agendamentos ilimitados`,
            'Suporte',
            'Relatórios'
        ]
    },
    {
        id: "PROFISSIONAL",
        name: "Profissional",
        description: "Ideal para clínicas de grande escala",
        oldPrice: "R$197,90",
        price: "97,90",
        features: [
            `Até ${PLANS["PROFISSIONAL"].maxServices} serviços`,
            `Agendamentos ilimitados`,
            'Suporte Prioritários',
            'Relatórios avançados'
        ]
    }
]