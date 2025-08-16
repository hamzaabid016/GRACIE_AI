"use client"
import React, { useState, useEffect } from "react"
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
import { Badge } from "../ui/badge"
import { Separator } from "../ui/separator"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow
} from "../ui/table"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger
} from "../ui/dialog"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue
} from "../ui/select"
import { Textarea } from "../ui/textarea"
import { Switch } from "../ui/switch"
import {
  UserPlus,
  Users,
  Mail,
  Shield,
  Edit3,
  Trash2,
  Crown,
  User,
  CheckCircle,
  XCircle
} from "lucide-react"
import { toast } from "sonner"

interface TeamMember {
  id: string
  email: string
  name: string
  role: "admin" | "user" | "viewer"
  status: "active" | "pending" | "suspended"
  department: string
  invitedBy: string
  invitedAt: string
}

interface InviteTeamMember {
  email: string
  name: string
  role: "admin" | "user" | "viewer"
  status: "active" | "pending" | "suspended"
  department: string
  invitedBy: string
}

interface TeamManagementProps {
  userEmail: string
}

// eslint-disable-next-line @typescript-eslint/explicit-function-return-type
export function TeamManagement( {userEmail}: TeamManagementProps) {
  const [isInviteDialogOpen, setIsInviteDialogOpen] = useState(false)
  const [inviteEmail, setInviteEmail] = useState("")
  const [inviteName, setInviteName] = useState("")
  const [inviteRole, setInviteRole] = useState<"admin" | "user" | "viewer">(
    "user"
  )
  const [inviteDepartment, setInviteDepartment] = useState("")
  const [inviteMessage, setInviteMessage] = useState("")
  const [searchTerm, setSearchTerm] = useState("")
  const [filterRole, setFilterRole] = useState<string>("all")
  const [filterStatus, setFilterStatus] = useState<string>("all")

  // Mock team members data
  const [teamMembers, setTeamMembers] = useState<TeamMember[]>([])

  const handleInviteMember = async () => {
    if (!inviteEmail || !inviteName) {
      toast.error("Please fill in all required fields")
      return
    }
    const newMember: InviteTeamMember = {
      email: inviteEmail,
      name: inviteName,
      role: inviteRole,
      status: "active",
      department: inviteDepartment,
      invitedBy: userEmail,
    }

    const backendBaseUrl = import.meta.env.VITE_BACKEND_BASE_URL

    try{
      const response = await fetch(`${backendBaseUrl}/team/invite`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(newMember),
      })

      if (!response.ok) throw new Error("Invite failed")

      const updated = await fetch(`${backendBaseUrl}/team`)

      const updatedData = await updated.json()
      setTeamMembers(
        updatedData.map((user: any) => ({
          id: String(user.id),
          name: user.name,
          email: user.email,
          role: user.role,
          department: user.department,
          status: user.status,
          invitedAt: user.invited_at,
          invitedBy: user.invited_by,
        }))
      )

      // Close modal and reset form
      setIsInviteDialogOpen(false)
      setInviteEmail("")
      setInviteName("")
      setInviteRole("user")
      setInviteDepartment("")
      setInviteMessage("")

      toast.success(`User added ${inviteEmail}`)

    }
    catch(err){
      console.error(err)
      toast.error("Failed to invite member")
    }

  }

  const handleToggleStatus = (id: string) => {
    setTeamMembers((prev) =>
      prev.map((member) =>
        member.id === id
          ? {
              ...member,
              status: member.status === "active" ? "suspended" : "active"
            }
          : member
      )
    )
    toast.success("Member status updated")
  }

  const handleRemoveMember = async (id: string) => {
    try{
      const backendBaseUrl = import.meta.env.VITE_BACKEND_BASE_URL
      const res = await fetch(`${backendBaseUrl}/team/${id}`, {
      method: "DELETE",
    })
    if (!res.ok) {
      throw new Error("Failed to delete member")
    }

    const data = await res.json()
    toast.success(data.message)
    const updated = await fetch(`${backendBaseUrl}/team`)
    const updatedData = await updated.json()
    setTeamMembers(
      updatedData.map((user: any) => ({
        id: String(user.id),
        name: user.name,
        email: user.email,
        role: user.role,
        department: user.department,
        status: user.status,
        invitedAt: user.invited_at,
        invitedBy: user.invited_by,
      }))
    )
    }
    catch(error){
      console.error(error)
      toast.error("Failed to remove member")
    }
  }

  const getRoleIcon = (role: string) => {
    switch (role) {
      case "admin":
        return <Crown className="h-4 w-4 text-bcg-orange" />
      case "user":
        return <User className="h-4 w-4 text-bcg-blue" />
      case "viewer":
        return <Shield className="h-4 w-4 text-muted-foreground" />
      default:
        return <User className="h-4 w-4" />
    }
  }

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "active":
        return (
          <Badge className="bg-green-100 text-green-800 border-green-200">
            <CheckCircle className="h-3 w-3 mr-1" />
            Active
          </Badge>
        )
      case "pending":
        return (
          <Badge className="bg-yellow-100 text-yellow-800 border-yellow-200">
            <Mail className="h-3 w-3 mr-1" />
            Pending
          </Badge>
        )
      case "suspended":
        return (
          <Badge className="bg-red-100 text-red-800 border-red-200">
            <XCircle className="h-3 w-3 mr-1" />
            Suspended
          </Badge>
        )
      default:
        return <Badge variant="secondary">{status}</Badge>
    }
  }


  useEffect(() => {
    const fetchUsers = async () => {
      try {
        const backendBaseUrl = import.meta.env.VITE_BACKEND_BASE_URL
        const response = await fetch(`${backendBaseUrl}/team`, {
          method: "GET",
          mode: "cors",
          credentials: "omit",
          headers: {
            "Content-Type": "application/json",
            Accept: "application/json"
          }
        })

        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`)
        }

        const data = await response.json()

        // Convert API data to match TeamMember interface
        const mappedUsers = data.map((user: any) => ({
          id: String(user.id),
          name: user.name,
          email: user.email,
          role: user.role,
          department: user.department || "",
          status: user.status,
          invitedBy: user.invited_by,
          invitedAt: user.invited_at,
        }))

        setTeamMembers(mappedUsers)
      } catch (error) {
        console.error("Failed to fetch users:", error)
        toast.error("Failed to load team members from server.")
      }
    }

    fetchUsers()
  }, [])

  const filteredMembers = teamMembers.filter((member) => {
    const matchesSearch =
      member.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      member.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
      member.department.toLowerCase().includes(searchTerm.toLowerCase())

    const matchesRole = filterRole === "all" || member.role === filterRole
    const matchesStatus = filterStatus === "all" || member.status === filterStatus

    return matchesSearch && matchesRole && matchesStatus
  })
  const stats = {
    total: teamMembers.length,
    active: teamMembers.filter((m) => m.status === "active").length,
    pending: teamMembers.filter((m) => m.status === "pending").length,
    admins: teamMembers.filter((m) => m.role === "admin").length
  }

  return (
    <div className="space-y-6">
      <div className={"pt-1"}>
        <h2 className="text-2xl font-semibold mb-2">Team Management</h2>
        <p className="text-[#828282] text-[14px]">
          Manage team member access, roles, and permissions for Gracie AI.
        </p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card className="card-elevated">
          <CardContent className="p-4">
            <div className="!flex flex-col gap-4">
                <div className={"flex justify-between items-center"}>
                  <p className="text-sm text-muted-foreground">Total Members</p>
                  <Users className="h-5 w-5 text-bcg-blue"/>
                </div>
                <p className="text-2xl font-bold">{stats.total}</p>
            </div>
          </CardContent>
        </Card>

        <Card className="card-elevated">
          <CardContent className="p-4">
            <div className="!flex flex-col gap-4">
              <div className={"flex justify-between items-center"}>
                <p className="text-sm text-muted-foreground">Active Users</p>
                <CheckCircle className="h-5 w-5 text-green-600"/>
              </div>
              <p className="text-2xl font-bold">{stats.active}</p>
            </div>
          </CardContent>
        </Card>

        <Card className="card-elevated">
          <CardContent className="p-4">
            <div className="!flex flex-col gap-4">
              <div className={"flex justify-between items-center"}>
                <p className="text-sm text-muted-foreground">Pending Invites</p>
                <Mail className="h-5 w-5 text-yellow-600"/>
              </div>
              <p className="text-2xl font-bold">{stats.pending}</p>

            </div>

          </CardContent>
        </Card>

        <Card className="card-elevated">
          <CardContent className="p-4">
            <div className="!flex flex-col gap-4">
              <div className={"flex justify-between items-center"}>
                <p className="text-sm text-muted-foreground">Administrators</p>
                <Crown className="h-5 w-5 text-bcg-orange"/>
              </div>
              <p className="text-2xl font-bold">{stats.admins}</p>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Actions Bar */}
      <Card className="card-elevated">
        <CardContent className="p-4">
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between space-y-4 lg:space-y-0">
            <div className="flex flex-col items-center sm:flex-row space-y-2 sm:space-y-0 sm:space-x-4">
            <Input
                placeholder="Search members..."
                value={searchTerm}
                onChange={(e) => {
                  setSearchTerm(e.target.value)
                }}
                className="w-full sm:w-64 bg-[#ff4d240d] h-[31px] rounded-[10px] border border-transparent placeholder:!text-[#F34F1A]"
              />
              <Select value={filterRole} onValueChange={setFilterRole}>
                <SelectTrigger className="w-full sm:w-32 !h-[31px]">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Roles</SelectItem>
                  <SelectItem value="admin">Admin</SelectItem>
                  <SelectItem value="user">User</SelectItem>
                  {/*<SelectItem value="viewer">Viewer</SelectItem>*/}
                </SelectContent>
              </Select>
              <Select value={filterStatus} onValueChange={setFilterStatus}>
               <SelectTrigger className="w-full sm:w-32 !h-[31px]">
                 <SelectValue />
               </SelectTrigger>
               <SelectContent>
                 <SelectItem value="all">All Status</SelectItem>
                 <SelectItem value="active">Active</SelectItem>
                 <SelectItem value="pending">Pending</SelectItem>
                 <SelectItem value="suspended">Suspended</SelectItem>
               </SelectContent>
              </Select>
            </div>

            <Dialog
              open={isInviteDialogOpen}
              onOpenChange={setIsInviteDialogOpen}
            >
              <DialogTrigger asChild>
                <Button className="btn-invite h-[31px]">
                  <UserPlus className="h-4 w-4 mr-2" />
                  Invite Member
                </Button>
              </DialogTrigger>
              <DialogContent className="sm:max-w-lg !p-0">
                <DialogHeader className={"p-6 bg-[#282828] rounded-tl-[10px] rounded-tr-[10px]"}>
                  <DialogTitle className={"text-[22px] font-bold !text-white"}>Invite Team Member</DialogTitle>
                  <DialogDescription className={"text-[14px] font-normal !text-[#E0E0E0]"}>
                    Send an invitation to join the Gracie AI platform.
                  </DialogDescription>
                </DialogHeader>
                <div className="space-y-4 p-6">
                  <div className="space-y-2">
                    <Label htmlFor="invite-email">Email Address *</Label>
                    <Input
                      id="invite-email"
                      type="email"
                      placeholder="colleague@bcg.com"
                      value={inviteEmail}
                      onChange={(e) => {
                        setInviteEmail(e.target.value)
                      }}
                      className={"!rounded-[10px]"}
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="invite-name">Full Name *</Label>
                    <Input
                      id="invite-name"
                      placeholder="John Smith"
                      value={inviteName}
                      onChange={(e) => {
                        setInviteName(e.target.value)
                      }}
                      className={"!rounded-[10px]"}
                    />
                  </div>

                  <div className={"flex gap-2 w-full"}>

                    <div className="space-y-2 w-[50%]">
                      <Label htmlFor="invite-role">Role</Label>
                      <Select
                        value={inviteRole}
                        onValueChange={(value: "admin" | "user" | "viewer") => {
                          setInviteRole(value)
                        }}
                      >
                        <SelectTrigger className={"!bg-transparent !border-[#E0E0E0] text-black"}>
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          {/*<SelectItem value="viewer">*/}
                          {/*  Viewer - Read-only access*/}
                          {/*</SelectItem>*/}
                          <SelectItem value="user">
                            User - Full access to chat
                          </SelectItem>
                          <SelectItem value="admin">
                            Admin - Full system access
                          </SelectItem>
                        </SelectContent>
                      </Select>
                    </div>

                    <div className="space-y-2 w-[50%]">
                    <Label htmlFor="invite-department">Department</Label>
                    <Input
                      id="invite-department"
                      placeholder="Marketing, HR, Operations..."
                      value={inviteDepartment}
                      onChange={(e) => {
                        setInviteDepartment(e.target.value)
                      }}
                      className={"!rounded-[10px] placeholder:!text-black"}
                    />
                  </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="invite-message">
                      Personal Description (Optional)
                    </Label>
                    <Textarea
                      id="invite-message"
                      placeholder="Welcome to the team! Looking forward to working with you..."
                      value={inviteMessage}
                      onChange={(e) => {
                        setInviteMessage(e.target.value)
                      }}
                      rows={3}
                      className={"placeholder:!text-[#1A1A1A] !border-[#E0E0E0]"}
                    />
                  </div>

                  <div className="flex justify-end space-x-2 pt-4">
                    <Button
                      onClick={() => {
                        setIsInviteDialogOpen(false)
                      }}
                      className={"py-[9px] px-[16px] rounded-[10px] w-[50%]"}
                    >
                      Cancel
                    </Button>
                    <Button className="py-[9px] px-[16px] bg-bcg-orange rounded-[10px] text-white w-[50%]" onClick={handleInviteMember}>
                      Send Invitation
                    </Button>
                  </div>
                </div>
              </DialogContent>
            </Dialog>
          </div>
        </CardContent>
      </Card>

      {/* Team Members Table */}
      <Card className="card-elevated">
        <CardHeader>
          <CardTitle>Team Members ({filteredMembers.length})</CardTitle>
          <CardDescription className={"text-[#828282] text-[14px] font-normal"}>
            Manage user roles, permissions, and access status.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Member</TableHead>
                <TableHead>Role</TableHead>
                <TableHead>Department</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Invited</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredMembers.map((member) => (
                <TableRow key={member.id}>
                  <TableCell>
                    <div className="flex items-center space-x-3">
                      <div className="h-8 w-8 bg-bcg-orange rounded-full flex items-center justify-center">
                        <span className="text-white text-sm font-medium">
                          {member.name
                            .split(" ")
                            .map((n) => n[0])
                            .join("")}
                        </span>
                      </div>
                      <div>
                        <p className="font-medium">{member.name}</p>
                        <p className="text-sm text-muted-foreground">
                          {member.email}
                        </p>
                      </div>
                    </div>
                  </TableCell>
                  <TableCell>
                    <div className="flex items-center space-x-2">
                      {getRoleIcon(member.role)}
                      <span className="capitalize">{member.role}</span>
                    </div>
                  </TableCell>
                  <TableCell>{member.department}</TableCell>
                  <TableCell>{getStatusBadge(member?.status)}</TableCell>
                  <TableCell className="text-sm text-muted-foreground">
                    {member.invitedAt}
                    <br />
                    <span className="text-xs">
                      by {member.invitedBy?.split("@")[0]}
                    </span>
                  </TableCell>
                  <TableCell className="text-right">
                    <div className="flex items-center justify-end space-x-2">
                      <Switch
                        checked={member.status === "active"}
                        onCheckedChange={() => {
                          handleToggleStatus(member.id)
                        }}
                        disabled={member.status === "pending"}
                      />
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => {
                          handleRemoveMember(member.id)
                        }}
                        className="text-red-600 hover:text-red-700 hover:bg-red-50"
                      >
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </div>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  )
}
