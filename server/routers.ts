import { COOKIE_NAME } from "@shared/const";
import { getSessionCookieOptions } from "./_core/cookies";
import { systemRouter } from "./_core/systemRouter";
import { publicProcedure, router } from "./_core/trpc";
import { notifyOwner } from "./_core/notification";
import { TRPCError } from "@trpc/server";
import { z } from "zod";

export const appRouter = router({
  system: systemRouter,
  auth: router({
    me: publicProcedure.query(opts => opts.ctx.user),
    logout: publicProcedure.mutation(({ ctx }) => {
      const cookieOptions = getSessionCookieOptions(ctx.req);
      ctx.res.clearCookie(COOKIE_NAME, { ...cookieOptions, maxAge: -1 });
      return { success: true } as const;
    }),
  }),

  contact: router({
    submit: publicProcedure
      .input(
        z.object({
          firstName: z.string().min(1).max(100).trim(),
          lastName: z.string().max(100).trim().optional().default(""),
          email: z.string().email().max(320).trim(),
          phone: z.string().max(30).trim().optional().default(""),
          // Validated against the known service catalogue — rejects arbitrary strings
          service: z.enum([
            "consultation",
            "social-media",
            "website-design",
            "content-creation",
            "brand-building",
            "basic-service",
            "business-growth",
            "bespoke-project",
            "product-photography",
            "product-videography",
            "app-development",
            "restaurant-content",
            "restaurant-package",
            "restaurant-group",
          ]),
          message: z.string().min(10, "Message must be at least 10 characters").max(5000).trim(),
        })
      )
      .mutation(async ({ input }) => {
        const serviceLabels: Record<string, string> = {
          "consultation": "Book a Consultation",
          "social-media": "Social Media Management",
          "website-design": "Website Design",
          "content-creation": "Content Creation",
          "brand-building": "Brand Building",
          "basic-service": "Basic Service (From £450)",
          "business-growth": "Business Growth Service (From £650)",
          "bespoke-project": "Bespoke Project (From £1,200)",
          "product-photography": "Product Photography (From £15/image)",
          "product-videography": "Product Videography (From £50)",
          "app-development": "Custom App Development",
          "restaurant-content": "Restaurant Content (£399/month)",
          "restaurant-package": "Restaurant Package (£649/month)",
          "restaurant-group": "Restaurant Package for a group (quoted)",
        };

        const serviceLabel = serviceLabels[input.service] || input.service;

        const emailContent = [
          `NEW ENQUIRY - ${serviceLabel}`,
          ``,
          `Name: ${input.firstName} ${input.lastName}`.trim(),
          `Email: ${input.email}`,
          input.phone ? `Phone: ${input.phone}` : "",
          `Service: ${serviceLabel}`,
          ``,
          `Message:`,
          input.message,
          ``,
          `---`,
          `Sent from WDG Videography website`,
        ]
          .filter(Boolean)
          .join("\n");

        // Send notification to owner — gracefully degrade if service not configured.
        // Do NOT leak internal config errors to the client.
        try {
          await notifyOwner({
            title: `New Enquiry: ${serviceLabel} - ${input.firstName} ${input.lastName}`.trim(),
            content: emailContent,
          });
        } catch (err) {
          // notifyOwner throws TRPCError when env vars are missing, or network errors
          // when the service is unreachable. Log server-side only, never expose to client.
          console.error("[contact.submit] Notification delivery failed:", err);
          throw new TRPCError({
            code: "INTERNAL_SERVER_ERROR",
            message:
              "Your message could not be delivered right now. Please email us directly at wdg.videography@gmail.com or call +44 7584 065559.",
          });
        }

        return { success: true };
      }),
  }),
});

export type AppRouter = typeof appRouter;
