import { getAllServices } from "../_data-access/get-all-services";
import { ServicesList } from "./service-list";
import { canPermission } from "@/utils/permissions/canPermission";
import { LabelSubscription } from "@/components/ui/label-subscription";

interface ServiceContentProps {
    userId: string;
}

export async function ServiceContent({ userId } : ServiceContentProps){
    const services = await getAllServices({ userId: userId })
    const permissions = await canPermission({ type: "service"})
    const MAX_SERVICES = permissions.plan?.maxServices ?? 3;
    const serviceList = services.data ?? [];
    const hasReachedLimit = serviceList.length >= MAX_SERVICES;


   
    return (
        <>
            {!permissions.hasPermission && hasReachedLimit && (
                <LabelSubscription expired={permissions.expired}/>
            )}
            <ServicesList services={services.data || []} permission={permissions}/>
        </>
    )
}