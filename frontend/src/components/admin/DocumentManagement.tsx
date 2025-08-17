import React, { useState, useEffect} from "react"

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
  Plus, Users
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
  type: "policy" | "procedure" | "handbook" | "faq" | "guide" | "access" | "other"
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
  const [selectedFile, setSelectedFile] = useState<File | null>(null)
  const [uploadFileType, setUploadFileType] = useState<Document["type"]>("other")

  // Mock documents data
  const [documents, setDocuments] = useState<Document[]>([])
  const formatFileSize = (bytes: number): string => {
    if (bytes < 1024) return `${bytes} B`
    if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`
    return `${(bytes / (1024 * 1024)).toFixed(1)} MB`
  }
  function getRandomWordCount(): number {
    return Math.floor(Math.random() * (25000 - 15000 + 1)) + 15000
  }
  useEffect(() => {
    const fetchDocuments = async () => {
      try {
        const backendBaseUrl = import.meta.env.VITE_BACKEND_BASE_URL
        const res = await fetch(`${backendBaseUrl}/files`)
        if (!res.ok) throw new Error("Failed to fetch documents")
        const data = await res.json()

        const formatted: Document[] = data.map((file: any) => ({
          id: String(file.id),
          name: file.name,
          type: file.type,
          status: file.status === "pending" ? "processing" : "active",
          size: formatFileSize(file.size),
          lastUpdated: file.last_updated.split("T")[0],
          updatedBy: "system",
          version: "1.0",
          tags: [],
          wordCount: getRandomWordCount(),
          category: "General",
          description: "Imported from server"
        }))

        setDocuments(formatted)
      } catch (error) {
        console.error("Error loading documents:", error)
        toast.error("Failed to load documents")
      }
    }

    fetchDocuments()
  }, [])

  const handleUploadDocument = async () => {
    if (!selectedFile || !uploadFileType) {
      toast.error("Please select a file, name, and type")
      return
    }
    setIsUploading(true)
    setUploadProgress(0)
    const formData = new FormData()
    formData.append("file", selectedFile)
    formData.append("type", uploadFileType)


    try{
      const res = await fetch(`${import.meta.env.VITE_BACKEND_BASE_URL}/create-embeddings`, {
        method: "POST",
        body: formData,
      })
      if (!res.ok) throw new Error("Upload failed")
      const data = await res.json()
      const newDoc: Document = {
        id: data.file_id.toString(),
        name: data.file_name,
        type: uploadFileType,
        status: data.status,
        size: `${(data.size / (1024 * 1024)).toFixed(1)} MB`,
        lastUpdated: new Date().toISOString().split("T")[0],
        updatedBy: "current-admin@bcg.com",
        version: "1.0",
        tags: [],
        wordCount: getRandomWordCount(),
        category: "General",
        description: "Uploaded via interface",
      }
      setDocuments((prev) => [newDoc, ...prev])
      toast.success("Document uploaded successfully")
      setIsUploadDialogOpen(false)
    }
    catch (err) {
          toast.error("File already exists.");
    } finally {
      setIsUploading(false)
      setUploadProgress(100)
    }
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

  const handleDeleteDocument = async (id: string) => {
    try {
      const response = await fetch(`${import.meta.env.VITE_BACKEND_BASE_URL}/delete-embeddings/${id}`, {
        method: "DELETE",
      })

      if (!response.ok) {
        const errorData = await response.json()
        throw new Error(errorData.detail || "Failed to delete document")
      }

      setDocuments((prev) => prev.filter((doc) => doc.id !== id))
      toast.success("Document deleted successfully")
    } catch (error) {
      console.error("Delete failed:", error)
      toast.error(`Error deleting document: ${(error as Error).message}`)
    }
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
      case "access":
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
      <div className={"pt-1"}>
        <h2 className="text-2xl font-semibold mb-2">Document Management</h2>
        <p className="text-[#828282] text-[14px]">
          Manage the knowledge base documents that power Gracie AI's responses.
        </p>
      </div>

      <Tabs defaultValue="documents" className="space-y-6">
        <TabsList
            className="
      w-full
      bg-white/95
      backdrop-blur
      rounded-[20px]
      p-2
      h-[44px]
      border border-black/5
      shadow-[0_1px_0_0_rgba(0,0,0,0.06),0_8px_20px_-10px_rgba(0,0,0,0.15)]
      flex items-center gap-2
    "
        >
          <TabsTrigger
              value="documents"
              className="
        flex-1
        rounded-[12px]
        px-5 py-2
        h-[31px]
        text-xs font-semibold tracking-wide
        text-[#141414]
        data-[state=active]:bg-black
        data-[state=active]:text-white
        data-[state=active]:shadow-[inset_0_0_0_1px_rgba(255,255,255,0.2)]
        transition-all
        focus-visible:outline-none
        focus-visible:ring-2
        focus-visible:ring-black/20
      "
          >
            Documents
          </TabsTrigger>

          <TabsTrigger
              value="sync"
              className="
        flex-1
        rounded-[12px]
        px-5 py-2
        text-[#141414]
        data-[state=active]:bg-black
        data-[state=active]:text-white
        data-[state=active]:shadow-[inset_0_0_0_1px_rgba(255,255,255,0.2)]
        transition-all
        focus-visible:outline-none
        focus-visible:ring-2
        focus-visible:ring-black/20
      "
          >
            Knowledge Base Sync
          </TabsTrigger>

          <TabsTrigger
              value="analytics"
              className="
        flex-1
        rounded-[12px]
        px-5 py-2
        h-[31px]
        text-xs font-semibold tracking-wide
        text-[#141414]
        data-[state=active]:bg-black
        data-[state=active]:text-white
        data-[state=active]:shadow-[inset_0_0_0_1px_rgba(255,255,255,0.2)]
        transition-all
        focus-visible:outline-none
        focus-visible:ring-2
        focus-visible:ring-black/20
      "
          >
            Analytics
          </TabsTrigger>
        </TabsList>

        <TabsContent value="documents" className="space-y-6">
          {/* Stats Cards */}
          <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
            <Card className="card-elevated">
              <CardContent className="p-4">
                <div className="!flex flex-col gap-4">
                  <div className={"flex justify-between items-center"}>
                    <p className="text-sm text-muted-foreground"> Total Documents</p>
                    <FileText className="h-5 w-5 text-bcg-orange"/>
                  </div>
                  <p className="text-2xl font-bold">{stats.total}</p>
                </div>
              </CardContent>
            </Card>

            <Card className="card-elevated">
              <CardContent className="p-4">

                <div className="!flex flex-col gap-4">
                  <div className={"flex justify-between items-center"}>
                    <p className="text-sm text-muted-foreground"> Active</p>
                    <CheckCircle className="h-5 w-5 text-bcg-orange"/>
                  </div>
                  <p className="text-2xl font-bold">{stats.active}</p>
                </div>

              </CardContent>
            </Card>

            <Card className="card-elevated">
              <CardContent className="p-4">
                <div className="!flex flex-col gap-4">
                  <div className={"flex justify-between items-center"}>
                    <p className="text-sm text-muted-foreground"> Processing</p>
                    <Clock className="h-5 w-5 text-bcg-orange"/>
                  </div>
                  <p className="text-2xl font-bold">{stats.processing}</p>
                </div>
              </CardContent>
            </Card>

            <Card className="card-elevated">
              <CardContent className="p-4">

                <div className="!flex flex-col gap-4">
                  <div className={"flex justify-between items-center"}>
                    <p className="text-sm text-muted-foreground"> Total Words</p>
                    <Database className="h-5 w-5 text-bcg-orange"/>
                  </div>
                  <p className="text-2xl font-bold">{stats.totalWords.toLocaleString()}</p>
                </div>

              </CardContent>
            </Card>

            <Card className="card-elevated">
              <CardContent className="p-4">

                <div className="!flex flex-col gap-4">
                  <div className={"flex justify-between items-center"}>
                    <p className="text-sm text-muted-foreground"> Total Size</p>
                    <Upload className="h-5 w-5 text-bcg-orange"/>
                  </div>
                  <p className="text-2xl font-bold">{stats.totalSize} MB</p>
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
                    placeholder="Search documents..."
                    value={searchTerm}
                    onChange={(e) => {
                      setSearchTerm(e.target.value)
                    }}
                    className="w-full sm:w-64 h-[31px] bg-[#ff4d240d] rounded-[10px] border border-transparent placeholder:!text-[#F34F1A]"
                  />
                  <Select value={filterType} onValueChange={setFilterType}>
                    <SelectTrigger className="w-full sm:w-36 !h-[31px]">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Types</SelectItem>
                      <SelectItem value="policy">Policy</SelectItem>
                      <SelectItem value="handbook">Handbook</SelectItem>
                      <SelectItem value="procedure">Procedure</SelectItem>
                      <SelectItem value="faq">FAQ</SelectItem>
                      <SelectItem value="guide">Guide</SelectItem>
                      <SelectItem value="access">Access</SelectItem>
                      <SelectItem value="other">Other</SelectItem>
                    </SelectContent>
                  </Select>
                  <Select value={filterStatus} onValueChange={setFilterStatus}>
                    <SelectTrigger className="w-full sm:w-32 !h-[31px]">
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
                    onClick={handleSyncKnowledgeBase}
                    disabled={isSyncing}
                    className={"syncing-doc  h-[31px]"}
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
                      <Button className="btn-invite h-[31px]">
                        <Upload className="h-4 w-4 mr-2" />
                        Upload Document
                      </Button>
                    </DialogTrigger>
                    <DialogContent className="sm:max-w-lg !p-0 max-h-[85vh] overflow-y-auto">
                      <DialogHeader className="p-6 bg-[#282828] rounded-tl-[10px] rounded-tr-[10px]">
                        <DialogTitle className="text-[22px] font-bold !text-white">Upload Document</DialogTitle>
                        <DialogDescription className="text-[14px] font-normal !text-[#E0E0E0]">
                          Upload a new document to the knowledge base.
                        </DialogDescription>
                      </DialogHeader>

                      <div className="space-y-4 p-6">
                        <div className="flex items-center justify-between w-full border border-[#E0E0E0] rounded-[10px] p-1.5 overflow-hidden">
                          {/* File input (hidden) */}
                          <input
                              id="document-file"
                              type="file"
                              accept=".pdf,.doc,.docx,.txt"
                              onChange={(e) => {
                                const file = e.target.files?.[0]
                                if (file) setSelectedFile(file)
                              }}
                              className="hidden h-[55px]"
                          />

                          {/* Filename (allow shrinking + ellipsis) */}
                          <label
                              htmlFor="document-file"
                              className="flex-1 min-w-0 px-3 py-2 text-gray-500 truncate cursor-pointer"
                          >
                            {selectedFile
                                ? selectedFile.name.length > 30
                                    ? `${selectedFile.name.slice(0, 15)}...${selectedFile.name.slice(-10)}`
                                    : selectedFile.name
                                : "No file selected"}
                          </label>

                          {/* Browse button (don’t let it shrink) */}
                          <label
                              htmlFor="document-file"
                              className="shrink-0 flex justify-center h-[47px] items-center px-[34px] pt-[14px] pb-[17px] bg-[#1A1A1A] text-white rounded-[10px] cursor-pointer"
                          >
                            Browse
                          </label>
                        </div>

                        <div className="space-y-2">
                          <Label htmlFor="document-type">Document Type</Label>
                          <Select onValueChange={(value) => setUploadFileType(value as Document["type"])}>
                            <SelectTrigger className={"!bg-transparent !border-[#E0E0E0] text-black"}>
                              <SelectValue placeholder="Select type"/>
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="policy">Policy</SelectItem>
                              <SelectItem value="handbook">Handbook</SelectItem>
                              <SelectItem value="procedure">
                                Procedure
                              </SelectItem>
                              <SelectItem value="faq">FAQ</SelectItem>
                              <SelectItem value="guide">Guide</SelectItem>
                              <SelectItem value="access">Access</SelectItem>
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
                              className={"border-![#E0E0E0]"}
                          />
                        </div>

                        {isUploading && (
                            <div className="space-y-2">
                              <Label>Upload Progress</Label>
                              <Progress value={uploadProgress}/>
                              <p className="text-sm text-muted-foreground">
                                {uploadProgress}% completed
                              </p>
                            </div>
                        )}

                        <div className="flex justify-end space-x-2 pt-4">
                          <Button
                              onClick={() => {
                                setIsUploadDialogOpen(false)
                              }}
                              className={"py-[9px] px-[16px] rounded-[10px] w-[50%]"}

                          >
                            Cancel
                          </Button>
                          <Button
                              onClick={handleUploadDocument}
                              disabled={isUploading}
                              className={"py-[9px] px-[16px] bg-bcg-orange rounded-[10px] text-white w-[50%]"}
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
                            {/* <Button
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
                            </Button> */}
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
          <div>
            <p className={"text-[#1A1A1A] text-[15px] font-bold"}> Knowledge Base Synchronization</p>
            <p className={"!m-0 text-[14px] text-[#828282] font-normal"}> Sync documents with the AI knowledge base to update Gracie's
              responses.
            </p>
          </div>
          <div className={"flex gap-4 !w-full"}>
            <Card className="card-elevated w-[50%]">
              <CardContent className="space-y-6 p-4">
                {isSyncing && (
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <span>Synchronizing knowledge base...</span>
                      <span>{syncProgress}%</span>
                    </div>
                    <Progress value={syncProgress} />
                  </div>
                )}

                <div className="grid grid-cols-1  gap-6">
                  <div className="space-y-4">
                    <h4 className="font-medium">Sync Status</h4>
                    <div className="space-y-3">
                      <div className="flex items-center justify-between">
                        <span>Last Sync</span>
                        <span className="text-sm text-[#4F4F4F]">
                          2 minutes ago
                        </span>
                      </div>
                      <div className="flex items-center justify-between">
                        <span>Documents Processed</span>
                        <span className="text-sm text-[#4F4F4F]">
                          {stats.active} / {stats.total}
                        </span>
                      </div>
                      <div className="flex items-center justify-between">
                        <span>Knowledge Base Version</span>
                        <span className="text-sm text-[#4F4F4F]">v2024.07.13</span>
                      </div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="card-elevated w-[50%]">
              <CardContent className="space-y-6 p-4">
                <div className="grid grid-cols-1  gap-6">
                  <div className="space-y-4">
                    <h4 className="font-medium">Pending Changes</h4>
                    <div className="space-y-3">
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
          </div>
        </TabsContent>

        <TabsContent value="analytics" className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Card className="card-elevated">
              <CardHeader>
                <CardTitle className={" text-[15px] font-bold"}>Document Categories</CardTitle>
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
                          <span className={"text-[#4F4F4F]"}>{count} docs</span>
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
                <CardTitle className={"text-[15px] font-bold"}>Recent Activity</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex items-center space-x-3">
                    <Upload className="h-4 w-4 text-orange-500" />
                    <div className="flex-1">
                      <p className="text-sm font-medium">Document uploaded</p>
                      <p className="text-xs text-muted-foreground">
                        2 hours ago
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-3">
                    <RefreshCw className="h-4 w-4 text-orange-500" />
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
