"use server"

import { Plan } from "@/generated/prisma"
import { PlanProps } from "../plans"

export interface PlanDetailInfo {
    maxServices: number;
}

async function getPlanLimits(): Promise<PlanProps> {
    return {
        BASIC: {
            maxServices: 4
        },
        PROFISSIONAL: {
            maxServices: 50
        }
    }
}

export async function getPlan(planId: Plan) {
    const limits = await getPlanLimits()
    return limits[planId]
}
