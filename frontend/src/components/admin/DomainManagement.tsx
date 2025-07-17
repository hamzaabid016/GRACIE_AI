import React, { useState } from "react";
import { Button } from "../ui/button";
import { Input } from "../ui/input";
import { Label } from "../ui/label";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle
} from "../ui/card"
import { Badge } from "../ui/badge";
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
import { Switch } from "../ui/switch";
import {
  Shield,
  Plus,
  Trash2,
  AlertTriangle,
  CheckCircle,
  Clock,
  Globe,
  Building
} from "lucide-react"
import { toast } from "sonner";

interface Domain {
  id: string
  domain: string
  status: "active" | "pending" | "blocked";
  type: "corporate" | "partner" | "contractor";
  userCount: number
  addedBy: string
  addedAt: string
  lastVerified: string
  autoApprove: boolean
  notes: string
}

export function DomainManagement() {
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false)
  const [newDomain, setNewDomain] = useState("");
  const [newDomainType, setNewDomainType] = useState<"corporate" | "partner" | "contractor">("corporate");
  const [newDomainNotes, setNewDomainNotes] = useState("");
  const [searchTerm, setSearchTerm] = useState("");
  const [filterType, setFilterType] = useState<string>("all");
  const [filterStatus, setFilterStatus] = useState<string>("all");

  // Mock domains data
  const [domains, setDomains] = useState<Domain[]>([
    {
      id: "1",
      domain: "bcg.com",
      status: "active",
      type: "corporate",
      userCount: 145,
      addedBy: "system@endspace.com.au",
      addedAt: "2024-01-01",
      lastVerified: "2024-07-13",
      autoApprove: true,
      notes: "Primary Born Creators Group domain"
    },
    {
      id: "2",
      domain: "borncreators.com",
      status: "active",
      type: "corporate",
      userCount: 89,
      addedBy: "admin@borncreators.com",
      addedAt: "2024-01-01",
      lastVerified: "2024-07-13",
      autoApprove: true,
      notes: "Main corporate domain"
    },
    {
      id: "3",
      domain: "partner-agency.com",
      status: "active",
      type: "partner",
      userCount: 23,
      addedBy: "sarah.connor@bcg.com",
      addedAt: "2024-03-15",
      lastVerified: "2024-07-10",
      autoApprove: false,
      notes: "Trusted partner agency"
    },
    {
      id: "4",
      domain: "freelancer-collective.com",
      status: "pending",
      type: "contractor",
      userCount: 0,
      addedBy: "john.smith@bcg.com",
      addedAt: "2024-07-12",
      lastVerified: "Never",
      autoApprove: false,
      notes: "New contractor group - needs verification"
    },
    {
      id: "5",
      domain: "suspicious-domain.com",
      status: "blocked",
      type: "contractor",
      userCount: 0,
      addedBy: "system",
      addedAt: "2024-07-11",
      lastVerified: "Never",
      autoApprove: false,
      notes: "Blocked due to security concerns"
    }
  ])

  const handleAddDomain = () => {
    if (!newDomain) {
      toast.error("Please enter a domain name");
      return
    }

    // Basic domain validation
    const domainRegex =
      /^[a-zA-Z0-9][a-zA-Z0-9-]{1,61}[a-zA-Z0-9]\.[a-zA-Z]{2,}$/
    if (!domainRegex.test(newDomain)) {
      toast.error("Please enter a valid domain name");
      return
    }

    // Check if domain already exists
    if (
      domains.some((d) => d.domain.toLowerCase() === newDomain.toLowerCase())
    ) {
      toast.error("This domain is already in the system");
      return
    }

    const domain: Domain = {
      id: Date.now().toString(),
      domain: newDomain.toLowerCase(),
      status: "pending",
      type: newDomainType,
      userCount: 0,
      addedBy: "current-admin@bcg.com",
      addedAt: new Date().toISOString().split("T")[0],
      lastVerified: "Never",
      autoApprove: false,
      notes: newDomainNotes
    }

    setDomains(prev => [...prev, domain])
    setIsAddDialogOpen(false)

    // Reset form
    setNewDomain("");
    setNewDomainType("corporate");
    setNewDomainNotes("");

    toast.success(`Domain ${newDomain} added successfully`)
  };

  const handleToggleStatus = (id: string, currentStatus: string) => {
    const newStatus =
      currentStatus === "active"
        ? "blocked"
        : currentStatus === "blocked"
        ? "active"
        : "active"

    setDomains((prev) =>
      prev.map((domain) =>
        domain.id === id
          ? { ...domain, status: newStatus as "active" | "pending" | "blocked" }
          : domain
      ))

    toast.success(`Domain status updated to ${newStatus}`)
  }

  const handleToggleAutoApprove = (id: string) => {
    setDomains((prev) =>
      prev.map((domain) =>
        domain.id === id
          ? { ...domain, autoApprove: !domain.autoApprove }
          : domain
      )
    )
    toast.success("Auto-approval setting updated");
  }

  const handleRemoveDomain = (id: string) => {
    setDomains((prev) => prev.filter((domain) => domain.id !== id))
    toast.success("Domain removed from system");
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
            <Clock className="h-3 w-3 mr-1" />
            Pending
          </Badge>
        )
      case "blocked":
        return (
          <Badge className="bg-red-100 text-red-800 border-red-200">
            <AlertTriangle className="h-3 w-3 mr-1" />
            Blocked
          </Badge>
        )
      default:
        return <Badge variant="secondary">{status}</Badge>
    }
  }

  const getTypeIcon = (type: string) => {
    switch (type) {
      case "corporate": return <Building className="h-4 w-4 text-bcg-blue" />
      case "partner": return <Globe className="h-4 w-4 text-bcg-orange" />
      case "contractor": return <Shield className="h-4 w-4 text-muted-foreground" />
      default:
        return <Globe className="h-4 w-4" />
    }
  }

  const filteredDomains = domains.filter((domain) => {
    const matchesSearch =
      domain.domain.toLowerCase().includes(searchTerm.toLowerCase()) ||
      domain.notes.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesType = filterType === "all" || domain.type === filterType
    const matchesStatus =
      filterStatus === "all" || domain.status === filterStatus

    return matchesSearch && matchesType && matchesStatus
  })

  const stats = {
    total: domains.length,
    active: domains.filter((d) => d.status === "active").length,
    pending: domains.filter((d) => d.status === "pending").length,
    blocked: domains.filter((d) => d.status === "blocked").length,
    totalUsers: domains.reduce((sum, d) => sum + d.userCount, 0)
  }

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-semibold mb-2">Domain Management</h2>
        <p className="text-muted-foreground">
          Manage authorized domains and control access to Gracie AI by
          organization.
        </p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
        <Card className="card-elevated">
          <CardContent className="p-4">
            <div className="flex items-center space-x-3">
              <Globe className="h-5 w-5 text-bcg-blue" />
              <div>
                <p className="text-sm text-muted-foreground">Total Domains</p>
                <p className="text-2xl font-bold">{stats.total}</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="card-elevated">
          <CardContent className="p-4">
            <div className="flex items-center space-x-3">
              <CheckCircle className="h-5 w-5 text-green-600" />
              <div>
                <p className="text-sm text-muted-foreground">Active</p>
                <p className="text-2xl font-bold">{stats.active}</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="card-elevated">
          <CardContent className="p-4">
            <div className="flex items-center space-x-3">
              <Clock className="h-5 w-5 text-yellow-600" />
              <div>
                <p className="text-sm text-muted-foreground">Pending</p>
                <p className="text-2xl font-bold">{stats.pending}</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="card-elevated">
          <CardContent className="p-4">
            <div className="flex items-center space-x-3">
              <AlertTriangle className="h-5 w-5 text-red-600" />
              <div>
                <p className="text-sm text-muted-foreground">Blocked</p>
                <p className="text-2xl font-bold">{stats.blocked}</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="card-elevated">
          <CardContent className="p-4">
            <div className="flex items-center space-x-3">
              <Building className="h-5 w-5 text-bcg-orange" />
              <div>
                <p className="text-sm text-muted-foreground">Total Users</p>
                <p className="text-2xl font-bold">{stats.totalUsers}</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Actions Bar */}
      <Card className="card-elevated">
        <CardContent className="p-4">
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between space-y-4 lg:space-y-0">
            <div className="flex flex-col sm:flex-row space-y-2 sm:space-y-0 sm:space-x-4">
              <Input
                placeholder="Search domains..."
                value={searchTerm}
                onChange={(e) => { setSearchTerm(e.target.value); }}
                className="w-full sm:w-64"
              />
              <Select value={filterType} onValueChange={setFilterType}>
                <SelectTrigger className="w-full sm:w-36">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Types</SelectItem>
                  <SelectItem value="corporate">Corporate</SelectItem>
                  <SelectItem value="partner">Partner</SelectItem>
                  <SelectItem value="contractor">Contractor</SelectItem>
                </SelectContent>
              </Select>
              <Select value={filterStatus} onValueChange={setFilterStatus}>
                <SelectTrigger className="w-full sm:w-32">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Status</SelectItem>
                  <SelectItem value="active">Active</SelectItem>
                  <SelectItem value="pending">Pending</SelectItem>
                  <SelectItem value="blocked">Blocked</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <Dialog open={isAddDialogOpen} onOpenChange={setIsAddDialogOpen}>
              <DialogTrigger asChild>
                <Button className="btn-auth">
                  <Plus className="h-4 w-4 mr-2" />
                  Add Domain
                </Button>
              </DialogTrigger>
              <DialogContent className="sm:max-w-md">
                <DialogHeader>
                  <DialogTitle>Add Authorized Domain</DialogTitle>
                  <DialogDescription>
                    Add a new domain to allow user registration from that
                    organization.
                  </DialogDescription>
                </DialogHeader>
                <div className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="new-domain">Domain Name *</Label>
                    <Input
                      id="new-domain"
                      placeholder="example.com"
                      value={newDomain}
                      onChange={(e) => { setNewDomain(e.target.value); }}
                    />
                    <p className="text-xs text-muted-foreground">
                      Enter domain without protocol (e.g., 'company.com' not
                      'https://company.com')
                    </p>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="domain-type">Organization Type</Label>
                    <Select
                      value={newDomainType}
                      onValueChange={(
                        value: "corporate" | "partner" | "contractor"
                      ) => setNewDomainType(value)}
                    >
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="corporate">
                          Corporate - Internal BCG domain
                        </SelectItem>
                        <SelectItem value="partner">
                          Partner - Trusted partner organization
                        </SelectItem>
                        <SelectItem value="contractor">
                          Contractor - External contractor group
                        </SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="domain-notes">Notes (Optional)</Label>
                    <Input
                      id="domain-notes"
                      placeholder="Brief description or notes about this domain..."
                      value={newDomainNotes}
                      onChange={(e) => { setNewDomainNotes(e.target.value); }}
                    />
                  </div>

                  <div className="flex justify-end space-x-2 pt-4">
                    <Button
                      variant="outline"
                      onClick={() => setIsAddDialogOpen(false)}
                    >
                      Cancel
                    </Button>
                    <Button className="btn-auth" onClick={handleAddDomain}>
                      Add Domain
                    </Button>
                  </div>
                </div>
              </DialogContent>
            </Dialog>
          </div>
        </CardContent>
      </Card>

      {/* Domains Table */}
      <Card className="card-elevated">
        <CardHeader>
          <CardTitle>Authorized Domains ({filteredDomains.length})</CardTitle>
          <CardDescription>
            Manage which domains can register and access Gracie AI.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Domain</TableHead>
                <TableHead>Type</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Users</TableHead>
                <TableHead>Auto Approve</TableHead>
                <TableHead>Added</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredDomains.map((domain) => (
                <TableRow key={domain.id}>
                  <TableCell>
                    <div>
                      <p className="font-medium">{domain.domain}</p>
                      {domain.notes && (
                        <p className="text-sm text-muted-foreground">
                          {domain.notes}
                        </p>
                      )}
                    </div>
                  </TableCell>
                  <TableCell>
                    <div className="flex items-center space-x-2">
                      {getTypeIcon(domain.type)}
                      <span className="capitalize">{domain.type}</span>
                    </div>
                  </TableCell>
                  <TableCell>{getStatusBadge(domain.status)}</TableCell>
                  <TableCell>
                    <span className="font-medium">{domain.userCount}</span>
                    <span className="text-muted-foreground"> users</span>
                  </TableCell>
                  <TableCell>
                    <Switch
                      checked={domain.autoApprove}
                      onCheckedChange={() => { handleToggleAutoApprove(domain.id); }}
                      disabled={domain.status !== "active"}
                    />
                  </TableCell>
                  <TableCell className="text-sm text-muted-foreground">
                    {domain.addedAt}
                    <br />
                    <span className="text-xs">
                      by {domain.addedBy.split("@")[0]}
                    </span>
                  </TableCell>
                  <TableCell className="text-right">
                    <div className="flex items-center justify-end space-x-2">
                      <Switch
                        checked={domain.status === "active"}
                        onCheckedChange={() =>
                          handleToggleStatus(domain.id, domain.status)
                        }
                        disabled={domain.status === "pending"}
                      />
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => { handleRemoveDomain(domain.id); }}
                        className="text-red-600 hover:text-red-700 hover:bg-red-50"
                        disabled={domain.userCount > 0}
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

      {/* Security Notice */}
      <Card className="card-elevated border-yellow-200 bg-yellow-50/50">
        <CardContent className="p-4">
          <div className="flex items-start space-x-3">
            <AlertTriangle className="h-5 w-5 text-yellow-600 mt-0.5" />
            <div>
              <h4 className="font-medium text-yellow-800">Security Notice</h4>
              <p className="text-sm text-yellow-700 mt-1">
                Only add domains that you trust. Users from authorized domains
                can register and access internal company information through
                Gracie AI. Regularly review and audit domain access to maintain
                security.
              </p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
