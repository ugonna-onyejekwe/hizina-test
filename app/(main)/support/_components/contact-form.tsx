"use client";

import { useState } from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { ArrowRight } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { FieldGroup } from "@/components/ui/field";
import { ControlledField } from "@/components/custom/controlled-field";
import { toast } from "@/components/ui/toast";

import { contactSchema, ContactValues } from "../_libs/schema";
import { sendSupportMessage } from "@/actions/support/send-support-message";
import { SUPPORT_EMAIL } from "@/lib/constants";

export function ContactForm() {
  const [isSubmitting, setIsSubmitting] = useState(false);

  const form = useForm<ContactValues>({
    resolver: zodResolver(contactSchema),
    defaultValues: {
      title: "",
      name: "",
      email: "",
      country: "",
      username: "",
      message: "",
    },
  });

  async function onSubmit(values: ContactValues) {
    setIsSubmitting(true);

    try {
      const res = await sendSupportMessage(values);

      if (res.ok) {
        toast.add({
          type: "success",
          title: "Message sent",
          description: "We'll reply by email within 48 hours.",
        });

        form.reset();
        return;
      }

      toast.add({
        type: "error",
        title: "Couldn't send your message",
        description: res.error || `Please try again or email ${SUPPORT_EMAIL}.`,
      });
    } catch (error) {
      console.error("Contact form error:", error);

      toast.add({
        type: "error",
        title: "Something went wrong",
        description: `Please try again or email ${SUPPORT_EMAIL}.`,
      });
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <form
      onSubmit={form.handleSubmit(onSubmit)}
      noValidate
      className="space-y-4 "
    >
      <FieldGroup className="grid gap-4 sm:grid-cols-2">
        <div className="col-span-2">
          <ControlledField control={form.control} name="name" label="Full name">
            {(field) => (
              <Input {...field} autoComplete="name" placeholder="Ada Okafor" />
            )}
          </ControlledField>
        </div>

        <ControlledField control={form.control} name="title" label="Subject">
          {(field) => (
            <Input
              {...field}
              placeholder="How can we help?"
              autoComplete="off"
            />
          )}
        </ControlledField>

        <ControlledField
          control={form.control}
          name="email"
          label="Email address"
        >
          {(field) => (
            <Input
              {...field}
              type="email"
              autoComplete="email"
              placeholder="name@example.com"
            />
          )}
        </ControlledField>

        <ControlledField control={form.control} name="country" label="Country">
          {(field) => (
            <Input
              {...field}
              autoComplete="country-name"
              placeholder="United Kingdom"
            />
          )}
        </ControlledField>

        <ControlledField
          control={form.control}
          name="username"
          label="Username"
        >
          {(field) => (
            <Input {...field} autoComplete="username" placeholder="@username" />
          )}
        </ControlledField>
      </FieldGroup>

      <FieldGroup>
        <ControlledField control={form.control} name="message" label="Message">
          {(field) => (
            <Textarea
              {...field}
              rows={6}
              placeholder="Tell us how we can help. If you're reporting content or a user, include any relevant details or links."
              className="min-h-32 resize-none"
            />
          )}
        </ControlledField>
      </FieldGroup>

      <Button type="submit" disabled={isSubmitting} className="w-full">
        {isSubmitting ? "Sending…" : "Send message"}
        <ArrowRight />
      </Button>
    </form>
  );
}
