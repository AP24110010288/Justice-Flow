/**
 * JUSTICEFLOW OPTIMIZATION ENGINE v3.0
 * Multi-Hour Block Greedy Job Sequencing with Delegation & Validation
 */

export const optimizeSchedule = (cases, maxHours = 8) => {
    // 1. Guard Clause: Return empty state if no cases exist
    if (!cases || cases.length === 0) {
        return { prioritizedCases: [], delegatedCases: [], totalValue: 0 };
    }

    // 2. The Legal Factory Weight Matrix
    const priorityWeights = {
        'Very High': 100,
        'High': 75,
        'Mid': 50,
        'Low': 25
    };

    // 3. Intelligent Sorting
    // Primary Sort: Highest cognitive weight first.
    // Secondary Sort: If weights are equal, prioritize the earliest absolute deadline.
    const sortedCases = [...cases].sort((a, b) => {
        const weightA = priorityWeights[a.priority] || 50; // Fallback to Mid if undefined
        const weightB = priorityWeights[b.priority] || 50;

        const weightDiff = weightB - weightA;
        if (weightDiff !== 0) return weightDiff;

        return (a.deadline || 8) - (b.deadline || 8);
    });

    // Initialize the daily timeline (e.g., 8 hours = 8 slots, initially all null)
    const schedule = new Array(maxHours).fill(null);

    const delegatedCases = [];
    const successfullyScheduled = [];
    let totalValue = 0;

    // 4. Multi-Hour Greedy Allocation
    sortedCases.forEach((legalCase) => {
        // Data Validation: Ensure duration and deadline are valid numbers
        const duration = Math.max(1, parseInt(legalCase.duration) || 1);
        const deadline = Math.min(maxHours, Math.max(1, parseInt(legalCase.deadline) || maxHours));

        // We start searching from the hour just before the deadline (0-indexed)
        let currentSlot = deadline - 1;
        let slotsToFill = [];

        // Scan backwards from deadline to find enough empty hours to complete the draft
        while (currentSlot >= 0 && slotsToFill.length < duration) {
            if (schedule[currentSlot] === null) {
                slotsToFill.push(currentSlot);
            }
            currentSlot--;
        }

        // 5. Evaluation & Task Locking
        if (slotsToFill.length === duration) {
            // SUCCESS: We found enough time! Lock the case into these specific hours.
            slotsToFill.forEach(slot => {
                schedule[slot] = legalCase;
            });

            totalValue += (priorityWeights[legalCase.priority] || 50);

            // Save the specific hours assigned (Convert from 0-indexed to 1-indexed for the UI)
            successfullyScheduled.push({
                ...legalCase,
                assignedSlots: slotsToFill.map(s => s + 1).sort((a, b) => a - b)
            });

        } else {
            // FAILURE: The Delegation Engine triggers if we can't fit the entire required duration
            let reason = "";

            if (legalCase.priority === 'Very High' || legalCase.priority === 'High') {
                reason = `CRITICAL BOTTLENECK: Requires ${duration}h before Hour ${deadline}. Only ${slotsToFill.length}h available. Delegate to Junior Counsel immediately to avoid default.`;
            } else {
                reason = `BANDWIDTH EXCEEDED: Cannot fit ${duration}h block before deadline. Defer to tomorrow's docket or assign to paralegal.`;
            }

            // Push to the overflow list
            delegatedCases.push({ ...legalCase, reason });
        }
    });

    // 6. Chronological Timeline Sorting
    // We sort the successfully scheduled cases by their *first assigned hour* // so the UI displays them in the exact order the lawyer needs to execute them.
    const prioritizedCases = successfullyScheduled.sort((a, b) => a.assignedSlots - b.assignedSlots);

    // Return the master analysis object to the React UI
    return {
        prioritizedCases,
        delegatedCases,
        totalValue
    };
};