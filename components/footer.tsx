"use client"

import { Calendar, Mail, Phone, User } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"

export function Footer() {
  return (
    <footer className="bg-gradient-to-r from-emerald-50 to-teal-50 dark:from-emerald-950/20 dark:to-teal-950/20 border-t">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Contact Section */}
        <div className="mb-12">
          <Card className="bg-gradient-to-r from-emerald-500 to-teal-600 text-white border-0">
            <CardContent className="p-8">
              <div className="text-center mb-8">
                <h2 className="text-3xl font-bold mb-4">Want an Event Planner?</h2>
                <p className="text-emerald-100 text-lg">Professional event planning services tailored to your needs</p>
              </div>

              <div className="grid md:grid-cols-3 gap-6 text-center">
                <div className="flex flex-col items-center space-y-2">
                  <div className="bg-white/20 p-3 rounded-full">
                    <User className="h-6 w-6" />
                  </div>
                  <div>
                    <p className="font-semibold">MOHD KAMRAN AHMED</p>
                    <p className="text-emerald-100 text-sm">Professional Event Planner</p>
                  </div>
                </div>

                <div className="flex flex-col items-center space-y-2">
                  <div className="bg-white/20 p-3 rounded-full">
                    <Phone className="h-6 w-6" />
                  </div>
                  <div>
                    <p className="font-semibold">9182967044</p>
                    <p className="text-emerald-100 text-sm">Call for consultation</p>
                  </div>
                </div>

                <div className="flex flex-col items-center space-y-2">
                  <div className="bg-white/20 p-3 rounded-full">
                    <Mail className="h-6 w-6" />
                  </div>
                  <div>
                    <p className="font-semibold">ahmed22kamran@gmail.com</p>
                    <p className="text-emerald-100 text-sm">Email for inquiries</p>
                  </div>
                </div>
              </div>

              <div className="text-center mt-8">
                <Button
                  variant="secondary"
                  size="lg"
                  className="bg-white text-emerald-600 hover:bg-emerald-50 font-semibold"
                >
                  CONTACT FOR MORE
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Copyright */}
        <div className="text-center pt-8 border-t border-emerald-200 dark:border-emerald-800">
          <div className="flex items-center justify-center space-x-2 mb-2">
            <Calendar className="h-5 w-5 text-emerald-600" />
            <span className="text-xl font-bold text-emerald-600">EventPlanner</span>
          </div>
          <p className="text-muted-foreground">© 2024 EventPlanner. All rights reserved.</p>
        </div>
      </div>
    </footer>
  )
}
