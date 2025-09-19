import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import rateLimit from "express-rate-limit";
import { z } from "zod";

export async function registerRoutes(app: Express): Promise<Server> {
  // Rate limiting for waitlist endpoint
  const waitlistLimiter = rateLimit({
    windowMs: 15 * 60 * 1000, // 15 minutes
    max: 5, // limit each IP to 5 requests per windowMs
    message: {
      error: "Too many waitlist submissions from this IP, please try again later."
    },
    standardHeaders: true,
    legacyHeaders: false
  });

  // Validation schema
  const waitlistSchema = z.object({
    name: z.string().min(1).max(100).trim(),
    email: z.string().email().max(254).trim(),
    phone: z.string().min(1).max(20).trim(),
    currentJob: z.string().min(1).max(200).trim(),
    // Honeypot field for basic bot protection
    website: z.string().optional().default("")
  });

  // Waitlist API endpoint
  app.post("/api/waitlist", waitlistLimiter, async (req, res) => {
    try {
      // Basic bot protection - if honeypot field is filled, it's likely a bot
      if (req.body.website && req.body.website.trim() !== "") {
        return res.status(400).json({ 
          error: "Invalid submission" 
        });
      }

      // Validate with Zod
      const validationResult = waitlistSchema.safeParse(req.body);
      
      if (!validationResult.success) {
        return res.status(400).json({ 
          error: "Invalid input data",
          details: validationResult.error.errors.map(e => e.message).join(", ")
        });
      }

      const { name, email, phone, currentJob } = validationResult.data;

      console.log("Waitlist submission:", { name, email, phone, currentJob });
      
      // Call external API
      const externalResponse = await callExternalWaitlistAPI({
        name,
        email,
        phone,
        currentJob
      });

      res.json({ 
        success: true, 
        message: "Successfully joined waitlist",
        id: externalResponse.id
      });
    } catch (error: any) {
      console.error("Waitlist submission error:", error);
      
      // Handle specific error types
      if (error.message === 'Invalid email format') {
        return res.status(400).json({ 
          error: "Please provide a valid email address" 
        });
      }
      
      if (error.message === 'External service temporarily unavailable') {
        return res.status(503).json({ 
          error: "Service temporarily unavailable. Please try again in a few minutes." 
        });
      }
      
      res.status(500).json({ 
        error: "An error occurred while processing your request. Please try again." 
      });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}

// TODO: Replace this with actual external API integration
async function callExternalWaitlistAPI(data: {
  name: string;
  email: string;
  phone: string;
  currentJob: string;
}) {
  // Simulate API call delay
  await new Promise(resolve => setTimeout(resolve, 500));
  
  // Validate email format
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(data.email)) {
    throw new Error('Invalid email format');
  }
  
  // Simulate random failures only in development
  if (process.env.NODE_ENV === 'development' && Math.random() < 0.05) {
    throw new Error('External service temporarily unavailable');
  }
  
  // This would be replaced with actual external API call
  // Example implementation:
  /*
  const response = await fetch(process.env.EXTERNAL_WAITLIST_API_URL!, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${process.env.EXTERNAL_API_KEY}`,
      'User-Agent': 'SaveMyCareer.ai/1.0'
    },
    body: JSON.stringify({
      fullName: data.name,
      email: data.email,
      phoneNumber: data.phone,
      currentPosition: data.currentJob,
      source: 'landing_page',
      timestamp: new Date().toISOString(),
      locale: 'en', // could be passed from frontend
    })
  });
  
  if (!response.ok) {
    const error = await response.json();
    throw new Error(error.message || 'External API error');
  }
  
  return await response.json();
  */
  
  return {
    id: `waitlist_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
    status: 'success',
    message: 'Successfully added to waitlist',
    timestamp: new Date().toISOString()
  };
}