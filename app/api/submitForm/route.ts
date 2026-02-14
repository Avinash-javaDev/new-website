import { NextRequest, NextResponse } from "next/server";
import clientPromise from "@/lib/mongodb";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();

    const {
      fullName,
      companyName,
      website,
      country,
      industry,
      email,
      phone,
      positionTitle,
      decisionMaker,
      budgetRange,
      timeline,
      lookingFor,
      briefDescription,
    } = body;

    const isPartial = Boolean((body as any).partial)

    const requiredFields = [
      "fullName",
      "companyName",
      "country",
      "industry",
      "email",
      "positionTitle",
      "budgetRange",
    ] as const;

    // If this is not a partial submit, enforce required fields. Partial submits are allowed
    // from intermediate steps and will be stored with whatever data was provided.
    if (!isPartial) {
      for (const field of requiredFields) {
        const value = (body as any)[field];
        if (!value || value.toString().trim() === "") {
          return NextResponse.json({ error: `Field "${field}" is required` }, { status: 400 });
        }
      }
    }

    const client = await clientPromise;
    const db = client.db("aiRequirementDB");

    const result = await db.collection("requirements").insertOne({
      fullName: fullName?.toString().trim() || "",
      companyName: companyName?.toString().trim() || "",
      website: website?.toString().trim() || "",
      country: country?.toString().trim() || "",
      industry: industry?.toString().trim() || "",
      email: email?.toString().trim() || "",
      phone: phone?.toString().trim() || "",
      positionTitle: positionTitle?.toString().trim() || "",
      decisionMaker: decisionMaker || "",
      budgetRange: budgetRange || "",
      timeline: timeline || "",
      lookingFor: lookingFor || "",
      briefDescription: briefDescription?.toString().trim() || "",
      partial: isPartial,
      submittedAt: new Date(),
    });

    console.log("Inserted ID:", result.insertedId);
    return NextResponse.json({ message: "Submitted successfully" }, { status: 200 });
  } catch (error) {
    console.error("API Error:", error);
    return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
  }
}

