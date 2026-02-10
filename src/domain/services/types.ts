export type ServiceHealth = "OK" | "Warning" | "Degraded";

export interface Service {
    id: string;
    name: string;
    errorRate: number;
    avgLatency: number;
    baselineLatency: number
    usage: number
}

export interface ServiceWithHealth extends Service {
    health: ServiceHealth
    riskScore: number
    riskReason: string
}