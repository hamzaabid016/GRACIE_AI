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
  Monitor, Plus
} from "lucide-react"
import {SidebarLock} from "@/svgs";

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
  const [sidebarOpen, setSidebarOpen] = useState(true);


  const adminStats = {
    totalUsers: 147,
    activeUsers: 89,
    totalDomains: 12,
    activeSessions: 23,
    totalDocuments: 284,
    lastSync: "2 minutes ago"
  }
  const toggleSidebar = () => {
    setSidebarOpen(!sidebarOpen);
  };

  return (
    <div className="h-screen bg-background flex flex-col">
      <div className="flex-1 overflow-hidden">
        {/*<Tabs*/}
        {/*  value={activeTab}*/}
        {/*  onValueChange={setActiveTab}*/}
        {/*  className="h-full flex flex-col"*/}
        {/*>*/}
        <div className="h-full flex-1 flex overflow-hidden">
          {/* Sidebar */}
          <div className={`${sidebarOpen ? "w-[280px]" :"w-[70px]"} h-full bg-white sidebar-border flex flex-col justify-between`}>
            <div>
              {/* Logo and Back Button */}
              <div className="p-4">

                <div className={`border-header-border ${sidebarOpen ? "" : "mt-2"}`}>
                  <div className="flex items-center justify-between mb-6">
                    {sidebarOpen && (
                        <div className="flex ml-4 mb-1 gap-2 items-center justify-center">
                          <ImageWithFallback
                              src={"/gracie-logo.png"}
                              alt="GRACIE AI"
                              className="h-[48px] w-[48px] object-contain z-10"
                          />
                          <h2 className="sidebar-gracie-name !text-[18px]">GRACIE ADMIN DASHBOARD</h2>
                        </div>
                    )}

                    <Button
                        variant="ghost"
                        onClick={toggleSidebar}
                        className={`h-9 w-9 !p-0 btn-ghost ${!sidebarOpen ? "mt-1" :""}`}
                    >
                      {/*<SidebarLock fill={isDarkMode ? "white" : "black"}/>*/}
                      <SidebarLock fill={"black"}/>
                    </Button>
                  </div>

                  {sidebarOpen ? (
                      <Button
                          variant="ghost"
                          onClick={onSwitchToApp}
                          className="back-to-gracie"
                      >
                        <span className={"flex text-white items-center gap-4 justify-start"}>
                          <ArrowLeft className="h-4 w-4 mr-2"/>
                          Back to Gracie
                        </span>
                      </Button>
                  ):(
                      <ImageWithFallback  src={"/gracie-logo.png"} className={"w-[30px] h-[30px] cursor-pointer"} onClick={onSwitchToApp} />
                  )}
                </div>

              </div>

              {sidebarOpen &&
                <p className="text-xs pl-4 font-normal text-[#828282] mt-2">
                  System Administration & Management
                </p>
              }

              {/* Nav Links */}
              <div className="mt-6 space-y-1">
                {[
                  // {value: "overview", label: "Overview", icon: <Monitor className="h-4 w-4"/>},
                  {value: "teams", label: "Teams", icon: <Users className="h-4 w-4"/>},
                  // {value: "domains", label: "Domains", icon: <Shield className="h-4 w-4"/>},
                  // {value: "activity", label: "Activity", icon: <Activity className="h-4 w-4"/>},
                  {value: "documents", label: "Documents", icon: <FileText className="h-4 w-4"/>},
                  // {value: "settings", label: "Settings", icon: <Settings className="h-4 w-4"/>}
                ].map(tab => (
                    <button
                        key={tab.value}
                        onClick={() => setActiveTab(tab.value)}
                        className={`w-full flex items-center px-4 py-2 ${!sidebarOpen ? "justify-center" : ""} text-sm font-medium ${
                            activeTab  === tab.value
                                ? "border-r-4 bg-accent border-bcg-orange text-bcg-orange"
                                : "text-muted-foreground hover:bg-accent"
                        }`}
                    >
                      <span className="mr-2">{tab.icon}</span>
                      {sidebarOpen && tab.label}
                    </button>
                ))}
              </div>
            </div>

            {/* User Info & Sign Out */}
            <div className="p-4 sidebar-footer-border flex items-center justify-between text-sm">
              {sidebarOpen &&
                <div>
                  <p className="font-medium">{userEmail}</p>
                  <p className="text-xs text-muted-foreground">System Administrator</p>
                </div>
              }
              <Button
                  variant="ghost"
                  onClick={onSignOut}
                  className="p-1 text-muted-foreground hover:text-bcg-orange"
              >
                <LogOut className="h-4 w-4"/>
              </Button>
            </div>
          </div>

          {/* Main Content Area */}
          <div className="flex-1 overflow-auto chat-layout-window">
            <div className="p-6">
              {activeTab === "teams" && <TeamManagement userEmail={userEmail}/>}
              {activeTab === "documents" && <DocumentManagement/>}
            </div>
          </div>
        </div>


        {/*<div className="flex-1 overflow-auto bg-muted/30">*/}
          {/*<div className="p-6">*/}
          {/*  <TabsContent value="overview" className="mt-0 space-y-6">*/}
          {/*    <div>*/}
          {/*      <h2 className="text-2xl font-semibold mb-2">*/}
          {/*        System Overview*/}
          {/*      </h2>*/}
          {/*      <p className="text-muted-foreground">*/}
          {/*        Monitor and manage your Gracie AI system from this central*/}
          {/*        dashboard.*/}
          {/*      </p>*/}
          {/*    </div>*/}

          {/*    /!* Stats Grid *!/*/}
          {/*    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">*/}
          {/*      <Card className="card-elevated">*/}
          {/*        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">*/}
          {/*          <CardTitle className="text-sm font-medium">*/}
          {/*            Total Users*/}
          {/*          </CardTitle>*/}
          {/*          <Users className="h-4 w-4 text-bcg-blue"/>*/}
          {/*        </CardHeader>*/}
          {/*        <CardContent>*/}
          {/*          <div className="text-2xl font-bold">*/}
          {/*            {adminStats.totalUsers}*/}
          {/*          </div>*/}
          {/*          <p className="text-xs text-muted-foreground">*/}
          {/*            {adminStats.activeUsers} active today*/}
          {/*          </p>*/}
          {/*        </CardContent>*/}
          {/*      </Card>*/}

          {/*      <Card className="card-elevated">*/}
          {/*        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">*/}
          {/*          <CardTitle className="text-sm font-medium">*/}
          {/*            Authorized Domains*/}
          {/*          </CardTitle>*/}
          {/*          <Shield className="h-4 w-4 text-bcg-orange"/>*/}
          {/*        </CardHeader>*/}
          {/*        <CardContent>*/}
          {/*          <div className="text-2xl font-bold">*/}
          {/*            {adminStats.totalDomains}*/}
          {/*          </div>*/}
          {/*          <p className="text-xs text-muted-foreground">*/}
          {/*            All verified &amp; active*/}
          {/*          </p>*/}
          {/*        </CardContent>*/}
          {/*      </Card>*/}

          {/*      <Card className="card-elevated">*/}
          {/*        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">*/}
          {/*          <CardTitle className="text-sm font-medium">*/}
          {/*            Active Sessions*/}
          {/*          </CardTitle>*/}
          {/*          <Activity className="h-4 w-4 text-bcg-lime"/>*/}
          {/*        </CardHeader>*/}
          {/*        <CardContent>*/}
          {/*          <div className="text-2xl font-bold">*/}
          {/*            {adminStats.activeSessions}*/}
          {/*          </div>*/}
          {/*          <p className="text-xs text-muted-foreground">*/}
          {/*            Current user sessions*/}
          {/*          </p>*/}
          {/*        </CardContent>*/}
          {/*      </Card>*/}

          {/*      <Card className="card-elevated">*/}
          {/*        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">*/}
          {/*          <CardTitle className="text-sm font-medium">*/}
          {/*            Knowledge Base*/}
          {/*          </CardTitle>*/}
          {/*          <Database className="h-4 w-4 text-bcg-blue"/>*/}
          {/*        </CardHeader>*/}
          {/*        <CardContent>*/}
          {/*          <div className="text-2xl font-bold">*/}
          {/*            {adminStats.totalDocuments}*/}
          {/*          </div>*/}
          {/*          <p className="text-xs text-muted-foreground">*/}
          {/*            Last sync: {adminStats.lastSync}*/}
          {/*          </p>*/}
          {/*        </CardContent>*/}
          {/*      </Card>*/}
          {/*    </div>*/}

          {/*    /!* Quick Actions *!/*/}
          {/*    <Card className="card-elevated">*/}
          {/*      <CardHeader>*/}
          {/*        <CardTitle>Quick Actions</CardTitle>*/}
          {/*        <CardDescription>*/}
          {/*          Common administrative tasks for managing your Gracie AI*/}
          {/*          system.*/}
          {/*        </CardDescription>*/}
          {/*      </CardHeader>*/}
          {/*      <CardContent>*/}
          {/*        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">*/}
          {/*          <Button*/}
          {/*              variant="outline"*/}
          {/*              onClick={() => {*/}
          {/*                setActiveTab("teams")*/}
          {/*              }}*/}
          {/*              className="h-20 flex flex-col items-center justify-center space-y-2 hover:bg-bcg-blue/5 hover:border-bcg-blue/20"*/}
          {/*          >*/}
          {/*            <Users className="h-6 w-6 text-bcg-blue"/>*/}
          {/*            <span>Invite Team Members</span>*/}
          {/*          </Button>*/}

          {/*          <Button*/}
          {/*              variant="outline"*/}
          {/*              onClick={() => {*/}
          {/*                setActiveTab("domains")*/}
          {/*              }}*/}
          {/*              className="h-20 flex flex-col items-center justify-center space-y-2 hover:bg-bcg-orange/5 hover:border-bcg-orange/20"*/}
          {/*          >*/}
          {/*            <Shield className="h-6 w-6 text-bcg-orange"/>*/}
          {/*            <span>Manage Domains</span>*/}
          {/*          </Button>*/}

          {/*          <Button*/}
          {/*              variant="outline"*/}
          {/*              onClick={() => {*/}
          {/*                setActiveTab("documents")*/}
          {/*              }}*/}
          {/*              className="h-20 flex flex-col items-center justify-center space-y-2 hover:bg-bcg-lime/5 hover:border-bcg-lime/20"*/}
          {/*          >*/}
          {/*            <FileText className="h-6 w-6 text-bcg-lime"/>*/}
          {/*            <span>Update Documents</span>*/}
          {/*          </Button>*/}
          {/*        </div>*/}
          {/*      </CardContent>*/}
          {/*    </Card>*/}

          {/*    /!* System Status *!/*/}
          {/*    <Card className="card-elevated">*/}
          {/*      <CardHeader>*/}
          {/*        <CardTitle>System Health</CardTitle>*/}
          {/*        <CardDescription>*/}
          {/*          Current status of all Gracie AI system components.*/}
          {/*        </CardDescription>*/}
          {/*      </CardHeader>*/}
          {/*      <CardContent>*/}
          {/*        <div className="space-y-4">*/}
          {/*          <div className="flex items-center justify-between">*/}
          {/*            <div className="flex items-center space-x-3">*/}
          {/*              <div className="h-3 w-3 bg-green-500 rounded-full"></div>*/}
          {/*              <span>AI Processing Engine</span>*/}
          {/*            </div>*/}
          {/*            <span className="text-sm text-green-600 font-medium">*/}
          {/*                Operational*/}
          {/*              </span>*/}
          {/*          </div>*/}
          {/*          <div className="flex items-center justify-between">*/}
          {/*            <div className="flex items-center space-x-3">*/}
          {/*              <div className="h-3 w-3 bg-green-500 rounded-full"></div>*/}
          {/*              <span>Knowledge Base Sync</span>*/}
          {/*            </div>*/}
          {/*            <span className="text-sm text-green-600 font-medium">*/}
          {/*                Up to Date*/}
          {/*              </span>*/}
          {/*          </div>*/}
          {/*          <div className="flex items-center justify-between">*/}
          {/*            <div className="flex items-center space-x-3">*/}
          {/*              <div className="h-3 w-3 bg-green-500 rounded-full"></div>*/}
          {/*              <span>Authentication Service</span>*/}
          {/*            </div>*/}
          {/*            <span className="text-sm text-green-600 font-medium">*/}
          {/*                Online*/}
          {/*              </span>*/}
          {/*          </div>*/}
          {/*          <div className="flex items-center justify-between">*/}
          {/*            <div className="flex items-center space-x-3">*/}
          {/*              <div className="h-3 w-3 bg-yellow-500 rounded-full"></div>*/}
          {/*              <span>Document Processing</span>*/}
          {/*            </div>*/}
          {/*            <span className="text-sm text-yellow-600 font-medium">*/}
          {/*                Processing Queue: 3*/}
          {/*              </span>*/}
          {/*          </div>*/}
          {/*        </div>*/}
          {/*      </CardContent>*/}
          {/*    </Card>*/}
          {/*  </TabsContent>*/}

          {/*  <TabsContent value="teams" className="mt-0">*/}
          {/*    <TeamManagement userEmail={userEmail}/>*/}
          {/*  </TabsContent>*/}

          {/*  <TabsContent value="domains" className="mt-0">*/}
          {/*    <DomainManagement/>*/}
          {/*  </TabsContent>*/}

          {/*  <TabsContent value="activity" className="mt-0">*/}
          {/*    <ActivityLogs/>*/}
          {/*  </TabsContent>*/}

          {/*  <TabsContent value="documents" className="mt-0">*/}
          {/*    <DocumentManagement/>*/}
          {/*  </TabsContent>*/}

          {/*  <TabsContent value="settings" className="mt-0">*/}
          {/*    <SystemSettings/>*/}
          {/*  </TabsContent>*/}
          {/*</div>*/}
        {/*</div>*/}
      </div>
    </div>
  )
}
