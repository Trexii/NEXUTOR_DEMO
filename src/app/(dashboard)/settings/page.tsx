'use client'

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Label } from '@/components/ui/label'
import { Switch } from '@/components/ui/switch'
import { 
  User, 
  CreditCard, 
  Shield, 
  LogOut, 
  AlertCircle,
  Bell,
  Globe,
  Lock,
  ChevronRight,
  Sparkles
} from 'lucide-react'

export default function SettingsPage() {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-extrabold text-slate-900 tracking-tight">Settings</h1>
        <p className="text-slate-500 mt-1">Manage your account, preferences, and subscription.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Navigation Sidebar for Settings */}
        <div className="lg:col-span-1 space-y-2">
          {[
            { icon: User, label: 'Account Management', active: true },
            { icon: CreditCard, label: 'Plan Manager', active: false },
            { icon: Shield, label: 'Privacy Settings', active: false },
            { icon: Bell, label: 'Notifications', active: false },
            { icon: Globe, label: 'Language & Region', active: false },
            { icon: AlertCircle, label: 'Disclaimer', active: false },
          ].map((item, i) => (
            <div 
              key={i}
              className={cn(
                "flex items-center justify-between p-4 rounded-2xl cursor-pointer transition-all",
                item.active ? "bg-white border border-slate-100 shadow-sm text-blue-600" : "text-slate-500 hover:bg-white hover:text-slate-900"
              )}
            >
              <div className="flex items-center gap-3">
                <item.icon className={cn("h-5 w-5", item.active ? "text-blue-600" : "text-slate-400")} />
                <span className="text-sm font-bold">{item.label}</span>
              </div>
              <ChevronRight className="h-4 w-4 opacity-50" />
            </div>
          ))}
          
          <div className="pt-4">
            <Button variant="ghost" className="w-full justify-start gap-3 p-4 h-auto text-red-500 hover:text-red-600 hover:bg-red-50 rounded-2xl">
              <LogOut className="h-5 w-5" />
              <span className="font-bold">Logout</span>
            </Button>
          </div>
        </div>

        {/* Content Area */}
        <div className="lg:col-span-2 space-y-6">
          {/* Account Card */}
          <Card className="border-slate-100 shadow-sm rounded-3xl bg-white overflow-hidden">
            <CardHeader>
              <CardTitle className="text-lg font-bold">Account Information</CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <Label className="text-xs font-bold text-slate-400 uppercase tracking-widest ml-1">Email Address</Label>
                  <div className="p-3 bg-slate-50 rounded-xl border border-slate-100 text-sm font-medium text-slate-600">
                    aryan@nexutorai.com
                  </div>
                </div>
                <div className="space-y-2">
                  <Label className="text-xs font-bold text-slate-400 uppercase tracking-widest ml-1">Password</Label>
                  <Button variant="outline" className="w-full h-11 rounded-xl border-slate-200 text-slate-600 font-bold">
                    Change Password
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Plan Card */}
          <Card className="border-blue-100 shadow-sm rounded-3xl bg-blue-50/30 overflow-hidden border-2">
            <CardContent className="p-8 flex flex-col sm:flex-row items-center justify-between gap-6">
              <div className="flex items-start gap-4">
                <div className="p-3 bg-blue-600 rounded-2xl shadow-lg shadow-blue-100">
                  <Sparkles className="h-6 w-6 text-white" />
                </div>
                <div>
                  <h4 className="text-xl font-extrabold text-slate-900">Basic Plan</h4>
                  <p className="text-sm text-slate-500 font-medium">Your next billing date is <span className="text-blue-600">March 15, 2026</span></p>
                </div>
              </div>
              <Button className="bg-white text-blue-600 hover:bg-blue-50 border border-blue-100 rounded-xl px-8 font-bold shadow-sm">
                Upgrade
              </Button>
            </CardContent>
          </Card>

          {/* Privacy & Safety */}
          <Card className="border-slate-100 shadow-sm rounded-3xl bg-white overflow-hidden">
            <CardHeader>
              <CardTitle className="text-lg font-bold">Privacy & Security</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center justify-between p-2">
                <div className="space-y-0.5">
                  <p className="text-sm font-bold text-slate-900">Show profile in community</p>
                  <p className="text-xs text-slate-500">Allow other students to find you and send friend requests.</p>
                </div>
                <Switch defaultChecked />
              </div>
              <div className="flex items-center justify-between p-2">
                <div className="space-y-0.5">
                  <p className="text-sm font-bold text-slate-900">AI Data Improvement</p>
                  <p className="text-xs text-slate-500">Allow AI to use your anonymized chat data to improve guidance.</p>
                </div>
                <Switch defaultChecked />
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}

function cn(...inputs: any[]) {
  return inputs.filter(Boolean).join(' ')
}
