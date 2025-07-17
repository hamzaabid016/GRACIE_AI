"use client"
import React, { useState } from "react"
import { Button } from "../ui/button"
import { Input } from "../ui/input"
import { Label } from "../ui/label"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle
} from "../ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../ui/tabs"
import { Switch } from "../ui/switch"
import { Textarea } from "../ui/textarea"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue
} from "../ui/select"
import { Separator } from "../ui/separator"
import {
  Settings,
  Save,
  RefreshCw,
  Shield,
  MessageSquare,
  Bell
} from "lucide-react"
import { toast } from "sonner"

// eslint-disable-next-line @typescript-eslint/explicit-function-return-type
export function SystemSettings() {
  const [isSaving, setIsSaving] = useState(false)

  const [systemSettings, setSystemSettings] = useState({
    systemName: "Gracie AI",
    systemDescription: "AI Assistant for Born Creators Group",
    maintenanceMode: false,
    maxConcurrentUsers: 500,
    sessionTimeout: 30,
    enableLogging: true,
    logRetentionDays: 90,
    enableBackups: true,
    backupFrequency: "daily"
  })

  const [aiSettings, setAiSettings] = useState({
    responseTemperature: 0.7,
    maxTokens: 1000,
    enableSafetyFilter: true,
    responseLanguage: "en",
    confidenceThreshold: 0.8,
    enableContextRetention: true,
    maxContextLength: 10,
    enablePersonalization: false
  })

  const [securitySettings, setSecuritySettings] = useState({
    requireEmailVerification: true,
    enableTwoFactor: false,
    sessionSecurity: "standard",
    ipRestrictions: false,
    allowedIpRanges: "",
    passwordPolicy: "strong",
    enableAuditLogging: true,
    dataRetentionDays: 365
  })

  const [notificationSettings, setNotificationSettings] = useState({
    enableSystemAlerts: true,
    enableSecurityAlerts: true,
    enableUserNotifications: true,
    alertEmail: "admin@bcg.com",
    alertThresholds: {
      errorRate: 5,
      responseTime: 3000,
      concurrentUsers: 400
    }
  })

  const handleSaveSettings = async (category: string) => {
    setIsSaving(true)
    await new Promise((resolve) => setTimeout(resolve, 1000))
    setIsSaving(false)
    toast.success(`${category} settings saved successfully`)
  }

  // eslint-disable-next-line @typescript-eslint/explicit-function-return-type
  const handleResetSettings = (category: string) => {
    toast.info(`${category} settings reset to defaults`)
  }

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-semibold mb-2">System Settings</h2>
        <p className="text-muted-foreground">
          Configure system behavior, security policies, and AI parameters for Gracie AI.
        </p>
      </div>

      <Tabs defaultValue="general" className="space-y-6">
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="general">General</TabsTrigger>
          <TabsTrigger value="ai">AI Configuration</TabsTrigger>
          <TabsTrigger value="security">Security</TabsTrigger>
          <TabsTrigger value="notifications">Notifications</TabsTrigger>
        </TabsList>

        {/* General Settings */}
        <TabsContent value="general" className="space-y-6">
          <Card className="card-elevated">
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Settings className="h-5 w-5" />
                <span>General System Settings</span>
              </CardTitle>
              <CardDescription>
                Basic system configuration and operational parameters.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="system-name">System Name</Label>
                    <Input
                      id="system-name"
                      value={systemSettings.systemName}
                      onChange={(e) => {
                        setSystemSettings((prev) => ({
                          ...prev,
                          systemName: e.target.value
                        }))
                      }}
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="system-description">System Description</Label>
                    <Textarea
                      id="system-description"
                      value={systemSettings.systemDescription}
                      onChange={(e) => {
                        setSystemSettings((prev) => ({
                          ...prev,
                          systemDescription: e.target.value
                        }))
                      }}
                      rows={3}
                    />
                  </div>
                </div>

                <div className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="session-timeout">
                      Session Timeout (minutes)
                    </Label>
                    <Input
                      id="session-timeout"
                      type="number"
                      value={systemSettings.sessionTimeout}
                      onChange={(e) => {
                        setSystemSettings((prev) => ({
                          ...prev,
                          sessionTimeout: parseInt(e.target.value)
                        }))
                      }}
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="backup-frequency">Backup Frequency</Label>
                    <Select
                      value={systemSettings.backupFrequency}
                      onValueChange={(value) => {
                        setSystemSettings((prev) => ({
                          ...prev,
                          backupFrequency: value
                        }))
                      }}
                    >
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="hourly">Hourly</SelectItem>
                        <SelectItem value="daily">Daily</SelectItem>
                        <SelectItem value="weekly">Weekly</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
              </div>

              <Separator />

              <div className="space-y-4">
                <h4 className="font-medium">System Toggles</h4>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="flex items-center justify-between space-x-2">
                    <div className="space-y-0.5">
                      <Label htmlFor="maintenance-mode">Maintenance Mode</Label>
                      <p className="text-sm text-muted-foreground">
                        Temporarily disable user access
                      </p>
                    </div>
                    <Switch
                      id="maintenance-mode"
                      checked={systemSettings.maintenanceMode}
                      onCheckedChange={(checked) => {
                        setSystemSettings((prev) => ({
                          ...prev,
                          maintenanceMode: checked
                        }))
                      }}
                    />
                  </div>

                  <div className="flex items-center justify-between space-x-2">
                    <div className="space-y-0.5">
                      <Label htmlFor="enable-logging">System Logging</Label>
                      <p className="text-sm text-muted-foreground">
                        Log system events and user actions
                      </p>
                    </div>
                    <Switch
                      id="enable-logging"
                      checked={systemSettings.enableLogging}
                      onCheckedChange={(checked) => {
                        setSystemSettings((prev) => ({
                          ...prev,
                          enableLogging: checked
                        }))
                      }}
                    />
                  </div>
                </div>
              </div>

              <div className="flex justify-end space-x-2">
                <Button
                  variant="outline"
                  onClick={() => handleResetSettings("General")}
                >
                  <RefreshCw className="h-4 w-4 mr-2" />
                  Reset to Defaults
                </Button>
                <Button
                  className="btn-auth"
                  onClick={async () => {
                    await handleSaveSettings("General")
                  }}
                  disabled={isSaving}
                >
                  <Save className="h-4 w-4 mr-2" />
                  {isSaving ? "Saving..." : "Save Changes"}
                </Button>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Security */}
        <TabsContent value="security" className="space-y-6">
          <Card className="card-elevated">
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Shield className="h-5 w-5" />
                <span>Security Settings</span>
              </CardTitle>
              <CardDescription>
                Configure authentication, access control, and security policies.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-4">
                <h4 className="font-medium">Security Features</h4>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="flex items-center justify-between space-x-2">
                    <div className="space-y-0.5">
                      <Label htmlFor="email-verification">Email Verification</Label>
                      <p className="text-sm text-muted-foreground">
                        Require email verification for new users
                      </p>
                    </div>
                    <Switch
                      id="email-verification"
                      checked={securitySettings.requireEmailVerification}
                      onCheckedChange={(checked) => {
                        setSecuritySettings((prev) => ({
                          ...prev,
                          requireEmailVerification: checked
                        }))
                      }}
                    />
                  </div>

                  <div className="flex items-center justify-between space-x-2">
                    <div className="space-y-0.5">
                      <Label htmlFor="audit-logging">Audit Logging</Label>
                      <p className="text-sm text-muted-foreground">
                        Log all security-related events
                      </p>
                    </div>
                    <Switch
                      id="audit-logging"
                      checked={securitySettings.enableAuditLogging}
                      onCheckedChange={(checked) => {
                        setSecuritySettings((prev) => ({
                          ...prev,
                          enableAuditLogging: checked
                        }))
                      }}
                    />
                  </div>
                </div>
              </div>

              <div className="flex justify-end space-x-2">
                <Button
                  variant="outline"
                  onClick={() => handleResetSettings("Security")}
                >
                  <RefreshCw className="h-4 w-4 mr-2" />
                  Reset to Defaults
                </Button>
                <Button
                  className="btn-auth"
                  onClick={async () => await handleSaveSettings("Security")}
                  disabled={isSaving}
                >
                  <Save className="h-4 w-4 mr-2" />
                  {isSaving ? "Saving..." : "Save Changes"}
                </Button>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Notifications */}
        <TabsContent value="notifications" className="space-y-6">
          <Card className="card-elevated">
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Bell className="h-5 w-5" />
                <span>Notification Settings</span>
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-4">
                <div className="flex items-center justify-between space-x-2">
                  <div className="space-y-0.5">
                    <Label htmlFor="system-alerts">System Alerts</Label>
                    <p className="text-sm text-muted-foreground">
                      Receive system health notifications
                    </p>
                  </div>
                  <Switch
                    id="system-alerts"
                    checked={notificationSettings.enableSystemAlerts}
                    onCheckedChange={(checked) => {
                      setNotificationSettings((prev) => ({
                        ...prev,
                        enableSystemAlerts: checked
                      }))
                    }}
                  />
                </div>
              </div>

              <div className="flex justify-end space-x-2">
                <Button
                  className="btn-auth"
                  onClick={async () =>
                    await handleSaveSettings("Notifications")
                  }
                  disabled={isSaving}
                >
                  <Save className="h-4 w-4 mr-2" />
                  {isSaving ? "Saving..." : "Save Changes"}
                </Button>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* AI */}
        <TabsContent value="ai" className="space-y-6">
          <Card className="card-elevated">
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <MessageSquare className="h-5 w-5" />
                <span>AI Configuration</span>
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="temperature">Response Temperature</Label>
                  <Input
                    id="temperature"
                    type="number"
                    min="0"
                    max="1"
                    step="0.1"
                    value={aiSettings.responseTemperature}
                    onChange={(e) => {
                      setAiSettings((prev) => ({
                        ...prev,
                        responseTemperature: parseFloat(e.target.value)
                      }))
                    }}
                  />
                </div>
              </div>

              <div className="flex justify-end space-x-2">
                <Button
                  className="btn-auth"
                  onClick={async () => {
                    await handleSaveSettings("AI")
                  }}
                  disabled={isSaving}
                >
                  <Save className="h-4 w-4 mr-2" />
                  {isSaving ? "Saving..." : "Save Changes"}
                </Button>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}
