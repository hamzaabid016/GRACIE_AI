import React, { useState } from "react"

import {
  FileText,
  Upload,
  Download,
  Trash2,
  RefreshCw,
  CheckCircle,
  Clock,
  AlertTriangle,
  Database,
  Search,
  Edit3,
  Eye,
  Plus
} from "lucide-react"
import { toast } from "sonner"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../ui/tabs"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle
} from "../ui/card"
import { Input } from "../ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../ui/select"
import { Button } from "../ui/button"
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "../ui/dialog"
import { Progress } from "../ui/progress"
import { Badge } from "../ui/badge"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow
} from "../ui/table"
import { Textarea } from "../ui/textarea"
import { Label } from "../ui/label"

interface Document {
  id: string
  name: string
  type: "policy" | "procedure" | "handbook" | "faq" | "guide" | "other"
  status: "active" | "draft" | "archived" | "processing"
  size: string
  lastUpdated: string
  updatedBy: string
  version: string
  wordCount: number
  tags: string[]
  category: string
  description: string
}

export function DocumentManagement() {
  const [isUploadDialogOpen, setIsUploadDialogOpen] = useState(false)
  const [isEditDialogOpen, setIsEditDialogOpen] = useState(false)
  const [selectedDocument, setSelectedDocument] = useState<Document | null>(
    null
  )
  const [searchTerm, setSearchTerm] = useState("")
  const [filterType, setFilterType] = useState<string>("all")
  const [filterStatus, setFilterStatus] = useState<string>("all")
  const [uploadProgress, setUploadProgress] = useState(0)
  const [isUploading, setIsUploading] = useState(false)
  const [isSyncing, setIsSyncing] = useState(false)
  const [syncProgress, setSyncProgress] = useState(0)

  // Mock documents data
  const [documents, setDocuments] = useState<Document[]>([
    {
      id: "1",
      name: "Employee Handbook 2024",
      type: "handbook",
      status: "active",
      size: "2.4 MB",
      lastUpdated: "2024-07-10",
      updatedBy: "hr@bcg.com",
      version: "3.2",
      wordCount: 15420,
      tags: ["hr", "policies", "benefits"],
      category: "Human Resources",
      description:
        "Comprehensive employee handbook covering all company policies and procedures"
    },
    {
      id: "2",
      name: "IT Security Policies",
      type: "policy",
      status: "active",
      size: "890 KB",
      lastUpdated: "2024-07-08",
      updatedBy: "it@bcg.com",
      version: "2.1",
      wordCount: 8650,
      tags: ["security", "it", "compliance"],
      category: "Information Technology",
      description:
        "Security policies and procedures for all IT systems and data handling"
    },
    {
      id: "3",
      name: "Project Management Guidelines",
      type: "guide",
      status: "active",
      size: "1.2 MB",
      lastUpdated: "2024-07-05",
      updatedBy: "ops@bcg.com",
      version: "1.8",
      wordCount: 12340,
      tags: ["projects", "management", "workflow"],
      category: "Operations",
      description: "Best practices and guidelines for managing client projects"
    },
    {
      id: "4",
      name: "Onboarding Procedures",
      type: "procedure",
      status: "draft",
      size: "650 KB",
      lastUpdated: "2024-07-12",
      updatedBy: "hr@bcg.com",
      version: "2.0-draft",
      wordCount: 5890,
      tags: ["onboarding", "hr", "new-hire"],
      category: "Human Resources",
      description: "Updated onboarding procedures for new team members"
    },
    {
      id: "5",
      name: "Client Communication FAQ",
      type: "faq",
      status: "processing",
      size: "340 KB",
      lastUpdated: "2024-07-13",
      updatedBy: "support@bcg.com",
      version: "1.5",
      wordCount: 3420,
      tags: ["faq", "clients", "communication"],
      category: "Customer Service",
      description:
        "Frequently asked questions about client communication protocols"
    },
    {
      id: "6",
      name: "Legacy Procedures Manual",
      type: "procedure",
      status: "archived",
      size: "3.1 MB",
      lastUpdated: "2023-12-15",
      updatedBy: "admin@bcg.com",
      version: "1.0",
      wordCount: 18950,
      tags: ["legacy", "archived", "procedures"],
      category: "Operations",
      description: "Archived procedures manual - no longer in active use"
    }
  ])

  const handleUploadDocument = () => {
    setIsUploading(true)
    setUploadProgress(0)

    // Simulate upload progress
    const interval = setInterval(() => {
      setUploadProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval)
          setIsUploading(false)
          setIsUploadDialogOpen(false)

          // Add new document
          const newDoc: Document = {
            id: Date.now().toString(),
            name: "New Document.pdf",
            type: "other",
            status: "processing",
            size: "1.5 MB",
            lastUpdated: new Date().toISOString().split("T")[0],
            updatedBy: "current-admin@bcg.com",
            version: "1.0",
            wordCount: 7500,
            tags: ["new"],
            category: "General",
            description: "Newly uploaded document"
          }

          setDocuments((prev) => [newDoc, ...prev])
          toast.success("Document uploaded successfully")
          return 100
        }
        return prev + 10
      })
    }, 200)
  }

  const handleSyncKnowledgeBase = () => {
    setIsSyncing(true)
    setSyncProgress(0)

    // Simulate sync progress
    const interval = setInterval(() => {
      setSyncProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval)
          setIsSyncing(false)
          toast.success("Knowledge base synchronized successfully")
          return 100
        }
        return prev + 5
      })
    }, 150)
  }

  const handleDeleteDocument = (id: string) => {
    setDocuments((prev) => prev.filter((doc) => doc.id !== id))
    toast.success("Document deleted successfully")
  }

  const handleEditDocument = (document: Document) => {
    setSelectedDocument(document)
    setIsEditDialogOpen(true)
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
      case "draft":
        return (
          <Badge className="bg-blue-100 text-blue-800 border-blue-200">
            <Edit3 className="h-3 w-3 mr-1" />
            Draft
          </Badge>
        )
      case "processing":
        return (
          <Badge className="bg-yellow-100 text-yellow-800 border-yellow-200">
            <Clock className="h-3 w-3 mr-1" />
            Processing
          </Badge>
        )
      case "archived":
        return (
          <Badge className="bg-gray-100 text-gray-800 border-gray-200">
            <Database className="h-3 w-3 mr-1" />
            Archived
          </Badge>
        )
      default:
        return <Badge variant="secondary">{status}</Badge>
    }
  }

  const getTypeIcon = (type: string) => {
    switch (type) {
      case "policy":
        return <AlertTriangle className="h-4 w-4 text-red-500" />
      case "handbook":
        return <FileText className="h-4 w-4 text-blue-500" />
      case "procedure":
        return <CheckCircle className="h-4 w-4 text-green-500" />
      case "faq":
        return <Search className="h-4 w-4 text-purple-500" />
      case "guide":
        return <Eye className="h-4 w-4 text-orange-500" />
      default:
        return <FileText className="h-4 w-4 text-gray-500" />
    }
  }

  const filteredDocuments = documents.filter((doc) => {
    const matchesSearch =
      doc.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      doc.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
      doc.tags.some((tag) =>
        tag.toLowerCase().includes(searchTerm.toLowerCase())
      )
    const matchesType = filterType === "all" || doc.type === filterType
    const matchesStatus = filterStatus === "all" || doc.status === filterStatus

    return matchesSearch && matchesType && matchesStatus
  })

  const stats = {
    total: documents.length,
    active: documents.filter((d) => d.status === "active").length,
    processing: documents.filter((d) => d.status === "processing").length,
    totalWords: documents.reduce((sum, d) => sum + d.wordCount, 0),
    totalSize: documents
      .reduce((sum, d) => sum + parseFloat(d.size), 0)
      .toFixed(1)
  }

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-semibold mb-2">Document Management</h2>
        <p className="text-muted-foreground">
          Manage the knowledge base documents that power Gracie AI's responses.
        </p>
      </div>

      <Tabs defaultValue="documents" className="space-y-6">
        <TabsList>
          <TabsTrigger value="documents">Documents</TabsTrigger>
          <TabsTrigger value="sync">Knowledge Base Sync</TabsTrigger>
          <TabsTrigger value="analytics">Analytics</TabsTrigger>
        </TabsList>

        <TabsContent value="documents" className="space-y-6">
          {/* Stats Cards */}
          <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
            <Card className="card-elevated">
              <CardContent className="p-4">
                <div className="flex items-center space-x-3">
                  <FileText className="h-5 w-5 text-bcg-blue" />
                  <div>
                    <p className="text-sm text-muted-foreground">
                      Total Documents
                    </p>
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
                    <p className="text-sm text-muted-foreground">Processing</p>
                    <p className="text-2xl font-bold">{stats.processing}</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="card-elevated">
              <CardContent className="p-4">
                <div className="flex items-center space-x-3">
                  <Database className="h-5 w-5 text-bcg-orange" />
                  <div>
                    <p className="text-sm text-muted-foreground">Total Words</p>
                    <p className="text-2xl font-bold">
                      {stats.totalWords.toLocaleString()}
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="card-elevated">
              <CardContent className="p-4">
                <div className="flex items-center space-x-3">
                  <Upload className="h-5 w-5 text-bcg-lime" />
                  <div>
                    <p className="text-sm text-muted-foreground">Total Size</p>
                    <p className="text-2xl font-bold">{stats.totalSize} MB</p>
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
                    placeholder="Search documents..."
                    value={searchTerm}
                    onChange={(e) => {
                      setSearchTerm(e.target.value)
                    }}
                    className="w-full sm:w-64"
                  />
                  <Select value={filterType} onValueChange={setFilterType}>
                    <SelectTrigger className="w-full sm:w-36">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Types</SelectItem>
                      <SelectItem value="policy">Policy</SelectItem>
                      <SelectItem value="handbook">Handbook</SelectItem>
                      <SelectItem value="procedure">Procedure</SelectItem>
                      <SelectItem value="faq">FAQ</SelectItem>
                      <SelectItem value="guide">Guide</SelectItem>
                      <SelectItem value="other">Other</SelectItem>
                    </SelectContent>
                  </Select>
                  <Select value={filterStatus} onValueChange={setFilterStatus}>
                    <SelectTrigger className="w-full sm:w-32">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Status</SelectItem>
                      <SelectItem value="active">Active</SelectItem>
                      <SelectItem value="draft">Draft</SelectItem>
                      <SelectItem value="processing">Processing</SelectItem>
                      <SelectItem value="archived">Archived</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="flex space-x-2">
                  <Button
                    variant="outline"
                    onClick={handleSyncKnowledgeBase}
                    disabled={isSyncing}
                  >
                    {isSyncing ? (
                      <>
                        <RefreshCw className="h-4 w-4 mr-2 animate-spin" />
                        Syncing...
                      </>
                    ) : (
                      <>
                        <RefreshCw className="h-4 w-4 mr-2" />
                        Sync KB
                      </>
                    )}
                  </Button>

                  <Dialog
                    open={isUploadDialogOpen}
                    onOpenChange={setIsUploadDialogOpen}
                  >
                    <DialogTrigger asChild>
                      <Button className="btn-auth">
                        <Upload className="h-4 w-4 mr-2" />
                        Upload Document
                      </Button>
                    </DialogTrigger>
                    <DialogContent className="sm:max-w-md">
                      <DialogHeader>
                        <DialogTitle>Upload Document</DialogTitle>
                        <DialogDescription>
                          Upload a new document to the knowledge base.
                        </DialogDescription>
                      </DialogHeader>
                      <div className="space-y-4">
                        <div className="space-y-2">
                          <Label htmlFor="document-file">Document File</Label>
                          <Input
                            id="document-file"
                            type="file"
                            accept=".pdf,.doc,.docx,.txt"
                          />
                        </div>

                        <div className="space-y-2">
                          <Label htmlFor="document-type">Document Type</Label>
                          <Select>
                            <SelectTrigger>
                              <SelectValue placeholder="Select type" />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="policy">Policy</SelectItem>
                              <SelectItem value="handbook">Handbook</SelectItem>
                              <SelectItem value="procedure">
                                Procedure
                              </SelectItem>
                              <SelectItem value="faq">FAQ</SelectItem>
                              <SelectItem value="guide">Guide</SelectItem>
                              <SelectItem value="other">Other</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>

                        <div className="space-y-2">
                          <Label htmlFor="document-description">
                            Description
                          </Label>
                          <Textarea
                            id="document-description"
                            placeholder="Brief description of the document content..."
                            rows={3}
                          />
                        </div>

                        {isUploading && (
                          <div className="space-y-2">
                            <Label>Upload Progress</Label>
                            <Progress value={uploadProgress} />
                            <p className="text-sm text-muted-foreground">
                              {uploadProgress}% completed
                            </p>
                          </div>
                        )}

                        <div className="flex justify-end space-x-2 pt-4">
                          <Button
                            variant="outline"
                            onClick={() => {
                              setIsUploadDialogOpen(false)
                            }}
                          >
                            Cancel
                          </Button>
                          <Button
                            className="btn-auth"
                            onClick={handleUploadDocument}
                            disabled={isUploading}
                          >
                            {isUploading ? "Uploading..." : "Upload"}
                          </Button>
                        </div>
                      </div>
                    </DialogContent>
                  </Dialog>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Documents Table */}
          <Card className="card-elevated">
            <CardHeader>
              <CardTitle>Documents ({filteredDocuments.length})</CardTitle>
              <CardDescription>
                Manage documents that form the knowledge base for Gracie AI.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Document</TableHead>
                    <TableHead>Type</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Size</TableHead>
                    <TableHead>Words</TableHead>
                    <TableHead>Last Updated</TableHead>
                    <TableHead className="text-right">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filteredDocuments.map((doc) => (
                    <TableRow key={doc.id}>
                      <TableCell>
                        <div>
                          <div className="flex items-center space-x-3">
                            {getTypeIcon(doc.type)}
                            <div>
                              <p className="font-medium">{doc.name}</p>
                              <p className="text-sm text-muted-foreground">
                                {doc.description}
                              </p>
                            </div>
                          </div>
                          <div className="flex flex-wrap gap-1 mt-2">
                            {doc.tags.map((tag) => (
                              <Badge
                                key={tag}
                                variant="secondary"
                                className="text-xs"
                              >
                                {tag}
                              </Badge>
                            ))}
                          </div>
                        </div>
                      </TableCell>
                      <TableCell>
                        <span className="capitalize">{doc.type}</span>
                      </TableCell>
                      <TableCell>{getStatusBadge(doc.status)}</TableCell>
                      <TableCell>{doc.size}</TableCell>
                      <TableCell>{doc.wordCount.toLocaleString()}</TableCell>
                      <TableCell className="text-sm text-muted-foreground">
                        {doc.lastUpdated}
                        <br />
                        <span className="text-xs">v{doc.version}</span>
                      </TableCell>
                      <TableCell className="text-right">
                        <div className="flex items-center justify-end space-x-2">
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => {
                              handleEditDocument(doc)
                            }}
                          >
                            <Edit3 className="h-4 w-4" />
                          </Button>
                          <Button variant="ghost" size="sm">
                            <Download className="h-4 w-4" />
                          </Button>
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => {
                              handleDeleteDocument(doc.id)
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
        </TabsContent>

        <TabsContent value="sync" className="space-y-6">
          <Card className="card-elevated">
            <CardHeader>
              <CardTitle>Knowledge Base Synchronization</CardTitle>
              <CardDescription>
                Sync documents with the AI knowledge base to update Gracie's
                responses.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              {isSyncing && (
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span>Synchronizing knowledge base...</span>
                    <span>{syncProgress}%</span>
                  </div>
                  <Progress value={syncProgress} />
                </div>
              )}

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-4">
                  <h4 className="font-medium">Sync Status</h4>
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <span>Last Sync</span>
                      <span className="text-sm text-muted-foreground">
                        2 minutes ago
                      </span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span>Documents Processed</span>
                      <span className="text-sm">
                        {stats.active} / {stats.total}
                      </span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span>Knowledge Base Version</span>
                      <span className="text-sm">v2024.07.13</span>
                    </div>
                  </div>
                </div>

                <div className="space-y-4">
                  <h4 className="font-medium">Pending Changes</h4>
                  <div className="space-y-2">
                    <div className="flex items-center space-x-2">
                      <Badge className="bg-blue-100 text-blue-800">+1</Badge>
                      <span className="text-sm">New documents to process</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Badge className="bg-orange-100 text-orange-800">2</Badge>
                      <span className="text-sm">Updated documents</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Badge className="bg-red-100 text-red-800">0</Badge>
                      <span className="text-sm">Deleted documents</span>
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="analytics" className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Card className="card-elevated">
              <CardHeader>
                <CardTitle>Document Categories</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {[
                    "Human Resources",
                    "Information Technology",
                    "Operations",
                    "Customer Service"
                  ].map((category) => {
                    const count = documents.filter(
                      (d) => d.category === category
                    ).length
                    const percentage = (count / documents.length) * 100
                    return (
                      <div key={category} className="space-y-1">
                        <div className="flex justify-between text-sm">
                          <span>{category}</span>
                          <span>{count} docs</span>
                        </div>
                        <Progress value={percentage} className="h-2" />
                      </div>
                    )
                  })}
                </div>
              </CardContent>
            </Card>

            <Card className="card-elevated">
              <CardHeader>
                <CardTitle>Recent Activity</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex items-center space-x-3">
                    <Upload className="h-4 w-4 text-blue-500" />
                    <div className="flex-1">
                      <p className="text-sm font-medium">Document uploaded</p>
                      <p className="text-xs text-muted-foreground">
                        2 hours ago
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-3">
                    <RefreshCw className="h-4 w-4 text-green-500" />
                    <div className="flex-1">
                      <p className="text-sm font-medium">
                        Knowledge base synced
                      </p>
                      <p className="text-xs text-muted-foreground">
                        3 hours ago
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-3">
                    <Edit3 className="h-4 w-4 text-orange-500" />
                    <div className="flex-1">
                      <p className="text-sm font-medium">Document updated</p>
                      <p className="text-xs text-muted-foreground">1 day ago</p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  )
}
