import React, { useState } from 'react';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../ui/card';
import { Badge } from '../ui/badge';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '../ui/table';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../ui/select';
import { Calendar } from '../ui/calendar';
import { Popover, PopoverContent, PopoverTrigger } from '../ui/popover';
import { Activity, Download, Filter, Calendar as CalendarIcon, User, MessageSquare, Shield, AlertTriangle, Info, CheckCircle } from 'lucide-react';
import { format } from 'date-fns';

interface ActivityLog {
  id: string;
  timestamp: string;
  user: string;
  action: string;
  category: 'auth' | 'chat' | 'admin' | 'system' | 'security';
  severity: 'info' | 'warning' | 'error' | 'success';
  details: string;
  ipAddress: string;
  userAgent: string;
  metadata?: Record<string, any>;
}

export function ActivityLogs() {
  const [searchTerm, setSearchTerm] = useState('');
  const [filterCategory, setFilterCategory] = useState<string>('all');
  const [filterSeverity, setFilterSeverity] = useState<string>('all');
  const [dateRange, setDateRange] = useState<{from?: Date; to?: Date}>({});
  const [selectedUser, setSelectedUser] = useState<string>('all');

  // Mock activity logs data
  const [activityLogs] = useState<ActivityLog[]>([
    {
      id: '1',
      timestamp: '2024-07-13T14:30:25Z',
      user: 'sarah.connor@bcg.com',
      action: 'User login successful',
      category: 'auth',
      severity: 'success',
      details: 'User authenticated successfully via email verification',
      ipAddress: '192.168.1.100',
      userAgent: 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36'
    },
    {
      id: '2',
      timestamp: '2024-07-13T14:25:12Z',
      user: 'john.smith@bcg.com',
      action: 'Chat conversation started',
      category: 'chat',
      severity: 'info',
      details: 'New chat session initiated with query about HR policies',
      ipAddress: '192.168.1.105',
      userAgent: 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36',
      metadata: { queryLength: 45, responseTime: 1.2 }
    },
    {
      id: '3',
      timestamp: '2024-07-13T14:20:08Z',
      user: 'admin@borncreators.com',
      action: 'Domain authorization updated',
      category: 'admin',
      severity: 'warning',
      details: 'Domain partner-agency.com auto-approval disabled',
      ipAddress: '192.168.1.1',
      userAgent: 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36',
      metadata: { domain: 'partner-agency.com', previousStatus: 'auto-approve' }
    },
    {
      id: '4',
      timestamp: '2024-07-13T14:15:33Z',
      user: 'system',
      action: 'Document sync completed',
      category: 'system',
      severity: 'success',
      details: 'Knowledge base updated with 15 new documents',
      ipAddress: 'internal',
      userAgent: 'Gracie-Sync-Service/1.0',
      metadata: { documentsAdded: 15, documentsUpdated: 3, syncDuration: 45.2 }
    },
    {
      id: '5',
      timestamp: '2024-07-13T14:10:17Z',
      user: 'emily.davis@bcg.com',
      action: 'Failed login attempt',
      category: 'security',
      severity: 'error',
      details: 'Invalid email verification token',
      ipAddress: '203.0.113.45',
      userAgent: 'Mozilla/5.0 (iPhone; CPU iPhone OS 16_0 like Mac OS X) AppleWebKit/605.1.15',
      metadata: { attemptCount: 3, tokenExpired: true }
    },
    {
      id: '6',
      timestamp: '2024-07-13T14:05:42Z',
      user: 'mike.wilson@bcg.com',
      action: 'Chat message flagged',
      category: 'security',
      severity: 'warning',
      details: 'Message flagged for potential sensitive information sharing',
      ipAddress: '192.168.1.110',
      userAgent: 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36',
      metadata: { flagReason: 'potential-pii', confidence: 0.85 }
    },
    {
      id: '7',
      timestamp: '2024-07-13T14:00:15Z',
      user: 'sarah.connor@bcg.com',
      action: 'Team member invited',
      category: 'admin',
      severity: 'info',
      details: 'Invitation sent to new.user@bcg.com',
      ipAddress: '192.168.1.100',
      userAgent: 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36',
      metadata: { inviteeEmail: 'new.user@bcg.com', role: 'user' }
    },
    {
      id: '8',
      timestamp: '2024-07-13T13:55:28Z',
      user: 'system',
      action: 'Backup completed',
      category: 'system',
      severity: 'success',
      details: 'Daily system backup completed successfully',
      ipAddress: 'internal',
      userAgent: 'Gracie-Backup-Service/1.0',
      metadata: { backupSize: '2.4GB', backupLocation: 's3://gracie-backups/' }
    }
  ]);

  const getSeverityIcon = (severity: string) => {
    switch (severity) {
      case 'success': return <CheckCircle className="h-4 w-4 text-green-600" />;
      case 'warning': return <AlertTriangle className="h-4 w-4 text-yellow-600" />;
      case 'error': return <AlertTriangle className="h-4 w-4 text-red-600" />;
      case 'info': return <Info className="h-4 w-4 text-blue-600" />;
      default: return <Info className="h-4 w-4" />;
    }
  };

  const getSeverityBadge = (severity: string) => {
    switch (severity) {
      case 'success':
        return <Badge className="bg-green-100 text-green-800 border-green-200">Success</Badge>;
      case 'warning':
        return <Badge className="bg-yellow-100 text-yellow-800 border-yellow-200">Warning</Badge>;
      case 'error':
        return <Badge className="bg-red-100 text-red-800 border-red-200">Error</Badge>;
      case 'info':
        return <Badge className="bg-blue-100 text-blue-800 border-blue-200">Info</Badge>;
      default:
        return <Badge variant="secondary">{severity}</Badge>;
    }
  };

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case 'auth': return <User className="h-4 w-4 text-bcg-blue" />;
      case 'chat': return <MessageSquare className="h-4 w-4 text-bcg-orange" />;
      case 'admin': return <Shield className="h-4 w-4 text-bcg-lime" />;
      case 'system': return <Activity className="h-4 w-4 text-gray-600" />;
      case 'security': return <AlertTriangle className="h-4 w-4 text-red-600" />;
      default: return <Info className="h-4 w-4" />;
    }
  };

  const formatTimestamp = (timestamp: string) => {
    const date = new Date(timestamp);
    return {
      date: format(date, 'MMM dd, yyyy'),
      time: format(date, 'HH:mm:ss')
    };
  };

  const filteredLogs = activityLogs.filter(log => {
    const matchesSearch = log.action.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         log.user.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         log.details.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = filterCategory === 'all' || log.category === filterCategory;
    const matchesSeverity = filterSeverity === 'all' || log.severity === filterSeverity;
    const matchesUser = selectedUser === 'all' || log.user === selectedUser;
    
    return matchesSearch && matchesCategory && matchesSeverity && matchesUser;
  });

  const uniqueUsers = Array.from(new Set(activityLogs.map(log => log.user))).sort();

  const stats = {
    total: activityLogs.length,
    today: activityLogs.filter(log => new Date(log.timestamp).toDateString() === new Date().toDateString()).length,
    errors: activityLogs.filter(log => log.severity === 'error').length,
    warnings: activityLogs.filter(log => log.severity === 'warning').length
  };

  const handleExportLogs = () => {
    // In a real implementation, this would export filtered logs
    toast.success('Activity logs exported successfully');
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-semibold mb-2">Activity Logs</h2>
        <p className="text-muted-foreground">
          Monitor system activity, user actions, and security events across Gracie AI.
        </p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card className="card-elevated">
          <CardContent className="p-4">
            <div className="flex items-center space-x-3">
              <Activity className="h-5 w-5 text-bcg-blue" />
              <div>
                <p className="text-sm text-muted-foreground">Total Events</p>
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
                <p className="text-sm text-muted-foreground">Today's Events</p>
                <p className="text-2xl font-bold">{stats.today}</p>
              </div>
            </div>
          </CardContent>
        </Card>
        
        <Card className="card-elevated">
          <CardContent className="p-4">
            <div className="flex items-center space-x-3">
              <AlertTriangle className="h-5 w-5 text-yellow-600" />
              <div>
                <p className="text-sm text-muted-foreground">Warnings</p>
                <p className="text-2xl font-bold">{stats.warnings}</p>
              </div>
            </div>
          </CardContent>
        </Card>
        
        <Card className="card-elevated">
          <CardContent className="p-4">
            <div className="flex items-center space-x-3">
              <AlertTriangle className="h-5 w-5 text-red-600" />
              <div>
                <p className="text-sm text-muted-foreground">Errors</p>
                <p className="text-2xl font-bold">{stats.errors}</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Filters Bar */}
      <Card className="card-elevated">
        <CardContent className="p-4">
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between space-y-4 lg:space-y-0">
            <div className="flex flex-col sm:flex-row space-y-2 sm:space-y-0 sm:space-x-4">
              <Input
                placeholder="Search logs..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full sm:w-64"
              />
              
              <Select value={filterCategory} onValueChange={setFilterCategory}>
                <SelectTrigger className="w-full sm:w-36">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Categories</SelectItem>
                  <SelectItem value="auth">Authentication</SelectItem>
                  <SelectItem value="chat">Chat</SelectItem>
                  <SelectItem value="admin">Admin</SelectItem>
                  <SelectItem value="system">System</SelectItem>
                  <SelectItem value="security">Security</SelectItem>
                </SelectContent>
              </Select>
              
              <Select value={filterSeverity} onValueChange={setFilterSeverity}>
                <SelectTrigger className="w-full sm:w-32">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Levels</SelectItem>
                  <SelectItem value="info">Info</SelectItem>
                  <SelectItem value="success">Success</SelectItem>
                  <SelectItem value="warning">Warning</SelectItem>
                  <SelectItem value="error">Error</SelectItem>
                </SelectContent>
              </Select>
              
              <Select value={selectedUser} onValueChange={setSelectedUser}>
                <SelectTrigger className="w-full sm:w-48">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Users</SelectItem>
                  {uniqueUsers.map(user => (
                    <SelectItem key={user} value={user}>
                      {user === 'system' ? 'System' : user.split('@')[0]}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            
            <div className="flex space-x-2">
              <Popover>
                <PopoverTrigger asChild>
                  <Button variant="outline" className="w-full sm:w-auto">
                    <CalendarIcon className="h-4 w-4 mr-2" />
                    Date Range
                  </Button>
                </PopoverTrigger>
                <PopoverContent className="w-auto p-0" align="start">
                  <Calendar
                    mode="range"
                    selected={dateRange}
                    onSelect={setDateRange}
                    numberOfMonths={2}
                  />
                </PopoverContent>
              </Popover>
              
              <Button 
                variant="outline" 
                onClick={handleExportLogs}
                className="w-full sm:w-auto"
              >
                <Download className="h-4 w-4 mr-2" />
                Export
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Activity Logs Table */}
      <Card className="card-elevated">
        <CardHeader>
          <CardTitle>Activity Events ({filteredLogs.length})</CardTitle>
          <CardDescription>
            Chronological log of system events and user activities.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Timestamp</TableHead>
                <TableHead>User</TableHead>
                <TableHead>Action</TableHead>
                <TableHead>Category</TableHead>
                <TableHead>Severity</TableHead>
                <TableHead>IP Address</TableHead>
                <TableHead className="max-w-xs">Details</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredLogs.map((log) => {
                const { date, time } = formatTimestamp(log.timestamp);
                return (
                  <TableRow key={log.id}>
                    <TableCell>
                      <div className="text-sm">
                        <div className="font-medium">{date}</div>
                        <div className="text-muted-foreground">{time}</div>
                      </div>
                    </TableCell>
                    <TableCell>
                      <div className="flex items-center space-x-2">
                        <div className="h-6 w-6 bg-bcg-blue rounded-full flex items-center justify-center">
                          <span className="text-white text-xs">
                            {log.user === 'system' ? 'S' : log.user.charAt(0).toUpperCase()}
                          </span>
                        </div>
                        <span className="text-sm">
                          {log.user === 'system' ? 'System' : log.user.split('@')[0]}
                        </span>
                      </div>
                    </TableCell>
                    <TableCell>
                      <span className="font-medium">{log.action}</span>
                    </TableCell>
                    <TableCell>
                      <div className="flex items-center space-x-2">
                        {getCategoryIcon(log.category)}
                        <span className="capitalize">{log.category}</span>
                      </div>
                    </TableCell>
                    <TableCell>
                      <div className="flex items-center space-x-2">
                        {getSeverityIcon(log.severity)}
                        {getSeverityBadge(log.severity)}
                      </div>
                    </TableCell>
                    <TableCell>
                      <span className="text-sm font-mono">{log.ipAddress}</span>
                    </TableCell>
                    <TableCell className="max-w-xs">
                      <div className="text-sm text-muted-foreground truncate" title={log.details}>
                        {log.details}
                      </div>
                      {log.metadata && (
                        <div className="text-xs text-muted-foreground mt-1">
                          {Object.entries(log.metadata).slice(0, 2).map(([key, value]) => (
                            <span key={key} className="mr-3">
                              {key}: {typeof value === 'number' ? value.toLocaleString() : String(value)}
                            </span>
                          ))}
                        </div>
                      )}
                    </TableCell>
                  </TableRow>
                );
              })}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}