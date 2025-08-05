import React, { useState } from "react"
import { Button } from "./ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle
} from "./ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./ui/tabs"
import { TeamManagement } from "./admin/TeamManagement"
import { DomainManagement } from "./admin/DomainManagement"
import { ActivityLogs } from "./admin/ActivityLogs"
import { DocumentManagement } from "./admin/DocumentManagement"
import { SystemSettings } from "./admin/SystemSettings"
import { ImageWithFallback } from "./figma/ImageWithFallback"
// import gracieImage from "figma:asset/65b821e30c2ed6096df34b0dcabfe95f8e252111.png"
import {
  Settings,
  Users,
  Shield,
  Activity,
  FileText,
  ArrowLeft,
  LogOut,
  Crown,
  Database,
  Monitor
} from "lucide-react"

interface AdminDashboardProps {
  userEmail: string
  onSignOut: () => void
  onSwitchToApp: () => void
}

export function AdminDashboard({
  userEmail,
  onSignOut,
  onSwitchToApp
}: AdminDashboardProps) {
  const [activeTab, setActiveTab] = useState("teams")

  const adminStats = {
    totalUsers: 147,
    activeUsers: 89,
    totalDomains: 12,
    activeSessions: 23,
    totalDocuments: 284,
    lastSync: "2 minutes ago"
  }

  return (
    <div className="h-screen bg-background flex flex-col">
      {/* Admin Header */}
      <div className="admin-header bg-card border-b border-border">
        <div className="flex items-center justify-between px-6 py-4">
          <div className="flex items-center space-x-4">
            <Button
              variant="ghost"
              onClick={onSwitchToApp}
              className="text-muted-foreground hover:text-foreground"
            >
              <ArrowLeft className="h-4 w-4 mr-2" />
              Back to Gracie
            </Button>
            <div className="flex items-center space-x-3">
              <div className="h-8 w-8 rounded-lg flex items-center justify-center">
                <ImageWithFallback
                  src={"/gracie-logo.png"}
                  alt="Gracie AI"
                  className="h-6 w-6 object-contain"
                />
              </div>
              <div>
                <h1 className="text-xl font-semibold">
                  Gracie Admin Dashboard
                </h1>
                <p className="text-sm text-muted-foreground">
                  System Administration & Management
                </p>
              </div>
            </div>
          </div>

          <div className="flex items-center space-x-4">
            <div className="text-right">
              <p className="text-sm font-medium">{userEmail}</p>
              <p className="text-xs text-muted-foreground">
                System Administrator
              </p>
            </div>
            <Button

              onClick={onSignOut}
              className="p-2 text-bcg-orange"
            >
              <LogOut className="h-4 w-4 mr-2 text-bcg-orange" />
              Sign Out
            </Button>
          </div>
        </div>
      </div>

      {/* Admin Content */}
      <div className="flex-1 overflow-hidden">
        <Tabs
          value={activeTab}
          onValueChange={setActiveTab}
          className="h-full flex flex-col"
        >
          <div className="bg-card border-b border-border px-6">
            <TabsList className="grid w-full grid-cols-6 max-w-4xl">
              {/*<TabsTrigger*/}
              {/*  value="overview"*/}
              {/*  className="flex items-center space-x-2"*/}
              {/*>*/}
              {/*  <Monitor className="h-4 w-4" />*/}
              {/*  <span>Overview</span>*/}
              {/*</TabsTrigger>*/}
              <TabsTrigger
                value="teams"
                className={`flex items-center space-x-2 ${activeTab === "teams" ? "text-bcg-orange":""}`}
              >
                <Users className="h-4 w-4" />
                <span className={activeTab === "teams" ? "!text-bcg-orange":""}>Teams</span>
              </TabsTrigger>
              {/*<TabsTrigger*/}
              {/*  value="domains"*/}
              {/*  className="flex items-center space-x-2"*/}
              {/*>*/}
              {/*  <Shield className="h-4 w-4" />*/}
              {/*  <span>Domains</span>*/}
              {/*</TabsTrigger>*/}
              {/*<TabsTrigger*/}
              {/*  value="activity"*/}
              {/*  className="flex items-center space-x-2"*/}
              {/*>*/}
              {/*  <Activity className="h-4 w-4" />*/}
              {/*  <span>Activity</span>*/}
              {/*</TabsTrigger>*/}
              <TabsTrigger
                value="documents"
                className={`flex items-center space-x-2 ${activeTab === "documents" ? "!text-bcg-orange":""}`}
              >
                <FileText className="h-4 w-4" />
                <span className={activeTab === "documents" ? "!text-bcg-orange":""}>Documents</span>
              </TabsTrigger>
              {/*<TabsTrigger*/}
              {/*  value="settings"*/}
              {/*  className="flex items-center space-x-2"*/}
              {/*>*/}
              {/*  <Settings className="h-4 w-4" />*/}
              {/*  <span>Settings</span>*/}
              {/*</TabsTrigger>*/}
            </TabsList>
          </div>

          <div className="flex-1 overflow-auto bg-muted/30">
            <div className="p-6">
              <TabsContent value="overview" className="mt-0 space-y-6">
                <div>
                  <h2 className="text-2xl font-semibold mb-2">
                    System Overview
                  </h2>
                  <p className="text-muted-foreground">
                    Monitor and manage your Gracie AI system from this central
                    dashboard.
                  </p>
                </div>

                {/* Stats Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                  <Card className="card-elevated">
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                      <CardTitle className="text-sm font-medium">
                        Total Users
                      </CardTitle>
                      <Users className="h-4 w-4 text-bcg-blue" />
                    </CardHeader>
                    <CardContent>
                      <div className="text-2xl font-bold">
                        {adminStats.totalUsers}
                      </div>
                      <p className="text-xs text-muted-foreground">
                        {adminStats.activeUsers} active today
                      </p>
                    </CardContent>
                  </Card>

                  <Card className="card-elevated">
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                      <CardTitle className="text-sm font-medium">
                        Authorized Domains
                      </CardTitle>
                      <Shield className="h-4 w-4 text-bcg-orange" />
                    </CardHeader>
                    <CardContent>
                      <div className="text-2xl font-bold">
                        {adminStats.totalDomains}
                      </div>
                      <p className="text-xs text-muted-foreground">
                        All verified &amp; active
                      </p>
                    </CardContent>
                  </Card>

                  <Card className="card-elevated">
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                      <CardTitle className="text-sm font-medium">
                        Active Sessions
                      </CardTitle>
                      <Activity className="h-4 w-4 text-bcg-lime" />
                    </CardHeader>
                    <CardContent>
                      <div className="text-2xl font-bold">
                        {adminStats.activeSessions}
                      </div>
                      <p className="text-xs text-muted-foreground">
                        Current user sessions
                      </p>
                    </CardContent>
                  </Card>

                  <Card className="card-elevated">
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                      <CardTitle className="text-sm font-medium">
                        Knowledge Base
                      </CardTitle>
                      <Database className="h-4 w-4 text-bcg-blue" />
                    </CardHeader>
                    <CardContent>
                      <div className="text-2xl font-bold">
                        {adminStats.totalDocuments}
                      </div>
                      <p className="text-xs text-muted-foreground">
                        Last sync: {adminStats.lastSync}
                      </p>
                    </CardContent>
                  </Card>
                </div>

                {/* Quick Actions */}
                <Card className="card-elevated">
                  <CardHeader>
                    <CardTitle>Quick Actions</CardTitle>
                    <CardDescription>
                      Common administrative tasks for managing your Gracie AI
                      system.
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                      <Button
                        variant="outline"
                        onClick={() => {
                          setActiveTab("teams")
                        }}
                        className="h-20 flex flex-col items-center justify-center space-y-2 hover:bg-bcg-blue/5 hover:border-bcg-blue/20"
                      >
                        <Users className="h-6 w-6 text-bcg-blue" />
                        <span>Invite Team Members</span>
                      </Button>

                      <Button
                        variant="outline"
                        onClick={() => {
                          setActiveTab("domains")
                        }}
                        className="h-20 flex flex-col items-center justify-center space-y-2 hover:bg-bcg-orange/5 hover:border-bcg-orange/20"
                      >
                        <Shield className="h-6 w-6 text-bcg-orange" />
                        <span>Manage Domains</span>
                      </Button>

                      <Button
                        variant="outline"
                        onClick={() => {
                          setActiveTab("documents")
                        }}
                        className="h-20 flex flex-col items-center justify-center space-y-2 hover:bg-bcg-lime/5 hover:border-bcg-lime/20"
                      >
                        <FileText className="h-6 w-6 text-bcg-lime" />
                        <span>Update Documents</span>
                      </Button>
                    </div>
                  </CardContent>
                </Card>

                {/* System Status */}
                <Card className="card-elevated">
                  <CardHeader>
                    <CardTitle>System Health</CardTitle>
                    <CardDescription>
                      Current status of all Gracie AI system components.
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center space-x-3">
                          <div className="h-3 w-3 bg-green-500 rounded-full"></div>
                          <span>AI Processing Engine</span>
                        </div>
                        <span className="text-sm text-green-600 font-medium">
                          Operational
                        </span>
                      </div>
                      <div className="flex items-center justify-between">
                        <div className="flex items-center space-x-3">
                          <div className="h-3 w-3 bg-green-500 rounded-full"></div>
                          <span>Knowledge Base Sync</span>
                        </div>
                        <span className="text-sm text-green-600 font-medium">
                          Up to Date
                        </span>
                      </div>
                      <div className="flex items-center justify-between">
                        <div className="flex items-center space-x-3">
                          <div className="h-3 w-3 bg-green-500 rounded-full"></div>
                          <span>Authentication Service</span>
                        </div>
                        <span className="text-sm text-green-600 font-medium">
                          Online
                        </span>
                      </div>
                      <div className="flex items-center justify-between">
                        <div className="flex items-center space-x-3">
                          <div className="h-3 w-3 bg-yellow-500 rounded-full"></div>
                          <span>Document Processing</span>
                        </div>
                        <span className="text-sm text-yellow-600 font-medium">
                          Processing Queue: 3
                        </span>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="teams" className="mt-0">
                <TeamManagement userEmail={userEmail}/>
              </TabsContent>

              <TabsContent value="domains" className="mt-0">
                <DomainManagement />
              </TabsContent>

              <TabsContent value="activity" className="mt-0">
                <ActivityLogs />
              </TabsContent>

              <TabsContent value="documents" className="mt-0">
                <DocumentManagement />
              </TabsContent>

              <TabsContent value="settings" className="mt-0">
                <SystemSettings />
              </TabsContent>
            </div>
          </div>
        </Tabs>
      </div>
    </div>
  )
}
