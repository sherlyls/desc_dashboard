import { Service, ServiceHealth } from "./types"

import {
    ERROR_RATE_DEGRADED,
    ERROR_RATE_WARNING,
    LATENCY_WARNING_MULTIPLIER,
    LATENCY_DEGRADED_MULTIPLIER,
} from "./thresholds"

export function deriveServiceHealth(service: Service): ServiceHealth {
    const latencyRatio = service.avgLatency / service.baselineLatency

    if (service.errorRate  > ERROR_RATE_DEGRADED || latencyRatio > LATENCY_DEGRADED_MULTIPLIER) {
        return "Degraded"
    }
    if (service.errorRate > ERROR_RATE_WARNING || latencyRatio > LATENCY_WARNING_MULTIPLIER) {
        return "Warning"
    }
    return "OK"
}
