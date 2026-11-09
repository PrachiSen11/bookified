'use server';

import {EndSessionResult, StartSessionResult} from "@/types";
import {connectToDatabase} from "@/database/mongoose";
import VoiceSession from "@/database/models/voice-session.model";
import Book from "@/database/models/book.model";
import {PLAN_LIMITS, getCurrentBillingPeriod} from "@/lib/subscription-constants";
import {getUserPlan} from "@/lib/subscription.server";
import {auth} from "@clerk/nextjs/server";


export const startVoiceSession = async (clerkId: string, bookId: string): Promise<StartSessionResult> => {
    try {
        const { userId } = await auth();
        if (!userId || userId !== clerkId) {
            return { success: false, error: 'Unauthorized' };
        }

        await connectToDatabase();

        const book = await Book.exists({ _id: bookId, clerkId: userId });
        if (!book) {
            return { success: false, error: 'Book not found.' };
        }

        const plan = await getUserPlan();
        const limits = PLAN_LIMITS[plan];
        const {start: billingPeriodStart, end: billingPeriodEnd} = getCurrentBillingPeriod();

        const sessionCount = await VoiceSession.countDocuments({
            clerkId,
            startedAt: { $gte: billingPeriodStart, $lt: billingPeriodEnd },
        });

        if (sessionCount >= limits.maxSessionsPerMonth) {
            const { revalidatePath } = await import("next/cache");
            revalidatePath("/");

            return {
                success: false,
                error: `You have reached the monthly session limit for your ${plan} plan (${limits.maxSessionsPerMonth}). Please upgrade for more sessions.`,
                isBillingError: true,
            };
        }

        const session = await VoiceSession.create({
            clerkId,
            bookId,
            startedAt: new Date(),
            billingPeriodStart,
            durationSeconds: 0,
        });

        return {
            success: true,
            sessionId: session._id.toString(),
            maxDurationMinutes: limits.maxDurationPerSession,
        }
    } catch (e) {
        console.error('Error starting voice session', e);
        return { success: false, error: 'Failed to start voice session. Please try again later.' }
    }
}

export const endVoiceSession = async (sessionId: string, durationSeconds: number): Promise<EndSessionResult> => {
    try {
        const { userId } = await auth();
        if (!userId) return { success: false, error: 'Unauthorized' };

        await connectToDatabase();
        const limits = PLAN_LIMITS[await getUserPlan()];
        const durationLimitSeconds = limits.maxDurationPerSession * 60;

        const result = await VoiceSession.findOneAndUpdate({ _id: sessionId, clerkId: userId }, {
            endedAt: new Date(),
            durationSeconds: Math.min(durationLimitSeconds, Math.max(0, Math.floor(durationSeconds))),
        });

        if(!result) return { success: false, error: 'Voice session not found.' }

        return { success: true }
    } catch (e) {
        console.error('Error ending voice session', e);
        return { success: false, error: 'Failed to end voice session. Please try again later.' }
    }
}
