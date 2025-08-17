'use server'

import prisma from "@/lib/prisma"

export async function getProfissionais(){
    try{
        const profissionais = await prisma.user.findMany({
            where: {
                status: true
            },
            include: {
                subscription: true
            }
        })
        return profissionais;
    } catch(err){
        return []
    }
}