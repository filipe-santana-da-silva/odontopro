'use server'

import { Subscription } from "@/generated/prisma";
import { Session } from 'next-auth'
import prisma from "@/lib/prisma";
import { getPlan } from "./get-permissions";
import { PLANS } from "../plans";
import { checkSubscriptionExpired } from "./checkSubscriptionExpired";
import { ResultPermissionProp } from "./canPermission";

export async function canCreateService(subscription: Subscription | null, session: Session): Promise<ResultPermissionProp>{
    try {
        const serviceCount = await prisma.service.count({
            where: {
                userId: session?.user?.id
            }
        })

        if(subscription && subscription.status === "active"){
            const plans = subscription.plan;
            const planLimits = await getPlan(plans)

            return {
                hasPermission: planLimits.maxServices === null || serviceCount < planLimits.maxServices,
                planId: subscription.plan,
                expired: false,
                plan: PLANS[subscription.plan]
            }
        }

        const checkUserLimit = await checkSubscriptionExpired(session);

        return checkUserLimit;
    } catch(err){
        return {
            hasPermission: false,
            planId: "EXPIRED",
            expired: false,
            plan: null
        }
    }
}