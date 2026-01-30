'use client'

import React from "react"

import { useState, useEffect } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Badge } from '@/components/ui/badge'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table'
import { Lock, RefreshCw, ChevronLeft, ChevronRight } from 'lucide-react'

interface Job {
  id: string
  status: string
  productId: string
  styleId: string
  progress: number
  email: string
  createdAt: string
}

interface Consent {
  id: string
  email: string
  consentVersion: string
  acceptedA: boolean
  acceptedB: boolean
  createdAt: string
}

export default function AdminPage() {
  const [isAuthenticated, setIsAuthenticated] = useState(false)
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')

  const [jobs, setJobs] = useState<Job[]>([])
  const [consents, setConsents] = useState<Consent[]>([])
  const [jobsPage, setJobsPage] = useState(1)
  const [consentsPage, setConsentsPage] = useState(1)
  const [isLoading, setIsLoading] = useState(false)

  const ITEMS_PER_PAGE = 10

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault()
    setError('')

    try {
      const res = await fetch('/api/admin/auth', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ password }),
      })

      if (res.ok) {
        setIsAuthenticated(true)
        loadData()
      } else {
        setError('Invalid password')
      }
    } catch (err) {
      setError('Authentication failed')
    }
  }

  const loadData = async () => {
    setIsLoading(true)
    try {
      const [jobsRes, consentsRes] = await Promise.all([
        fetch(`/api/admin/jobs?page=${jobsPage}&limit=${ITEMS_PER_PAGE}`),
        fetch(`/api/admin/consents?page=${consentsPage}&limit=${ITEMS_PER_PAGE}`),
      ])

      if (jobsRes.ok) {
        const jobsData = await jobsRes.json()
        setJobs(jobsData.jobs || [])
      }

      if (consentsRes.ok) {
        const consentsData = await consentsRes.json()
        setConsents(consentsData.consents || [])
      }
    } catch (err) {
      console.error('Failed to load data:', err)
    }
    setIsLoading(false)
  }

  useEffect(() => {
    if (isAuthenticated) {
      loadData()
    }
  }, [isAuthenticated, jobsPage, consentsPage])

  const getStatusBadge = (status: string) => {
    const variants: Record<string, 'default' | 'secondary' | 'destructive' | 'outline'> = {
      queued: 'secondary',
      processing: 'default',
      completed: 'outline',
      failed: 'destructive',
    }
    return <Badge variant={variants[status] || 'secondary'}>{status}</Badge>
  }

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-muted/30 p-4">
        <Card className="w-full max-w-sm">
          <CardHeader className="text-center">
            <div className="w-12 h-12 rounded-full bg-muted flex items-center justify-center mx-auto mb-4">
              <Lock className="size-5 text-muted-foreground" />
            </div>
            <CardTitle>Admin Access</CardTitle>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleLogin} className="space-y-4">
              <div>
                <Label htmlFor="password">Password</Label>
                <Input
                  id="password"
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter admin password"
                  className="mt-2"
                />
              </div>
              {error && <p className="text-sm text-destructive">{error}</p>}
              <Button type="submit" className="w-full">
                Sign In
              </Button>
            </form>
          </CardContent>
        </Card>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-muted/30">
      <header className="bg-background border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between">
          <h1 className="text-xl font-bold">Pet Canvas Admin</h1>
          <Button
            variant="ghost"
            size="sm"
            onClick={loadData}
            disabled={isLoading}
          >
            <RefreshCw className={`size-4 mr-2 ${isLoading ? 'animate-spin' : ''}`} />
            Refresh
          </Button>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <Tabs defaultValue="jobs" className="space-y-6">
          <TabsList>
            <TabsTrigger value="jobs">Jobs</TabsTrigger>
            <TabsTrigger value="consents">Consent Logs</TabsTrigger>
          </TabsList>

          <TabsContent value="jobs">
            <Card>
              <CardHeader>
                <CardTitle>Generation Jobs</CardTitle>
              </CardHeader>
              <CardContent>
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>ID</TableHead>
                      <TableHead>Status</TableHead>
                      <TableHead>Progress</TableHead>
                      <TableHead>Product</TableHead>
                      <TableHead>Style</TableHead>
                      <TableHead>Email</TableHead>
                      <TableHead>Created</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {jobs.length === 0 ? (
                      <TableRow>
                        <TableCell colSpan={7} className="text-center text-muted-foreground">
                          No jobs found
                        </TableCell>
                      </TableRow>
                    ) : (
                      jobs.map((job) => (
                        <TableRow key={job.id}>
                          <TableCell className="font-mono text-xs">
                            {job.id.slice(0, 8)}...
                          </TableCell>
                          <TableCell>{getStatusBadge(job.status)}</TableCell>
                          <TableCell>{job.progress}%</TableCell>
                          <TableCell>{job.productId}</TableCell>
                          <TableCell>{job.styleId}</TableCell>
                          <TableCell>{job.email}</TableCell>
                          <TableCell>
                            {new Date(job.createdAt).toLocaleString()}
                          </TableCell>
                        </TableRow>
                      ))
                    )}
                  </TableBody>
                </Table>

                {/* Pagination */}
                <div className="flex items-center justify-end gap-2 mt-4">
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => setJobsPage((p) => Math.max(1, p - 1))}
                    disabled={jobsPage === 1}
                  >
                    <ChevronLeft className="size-4" />
                  </Button>
                  <span className="text-sm text-muted-foreground">Page {jobsPage}</span>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => setJobsPage((p) => p + 1)}
                    disabled={jobs.length < ITEMS_PER_PAGE}
                  >
                    <ChevronRight className="size-4" />
                  </Button>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="consents">
            <Card>
              <CardHeader>
                <CardTitle>Consent Logs</CardTitle>
              </CardHeader>
              <CardContent>
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Email</TableHead>
                      <TableHead>Version</TableHead>
                      <TableHead>Photo Rights</TableHead>
                      <TableHead>Artwork Rights</TableHead>
                      <TableHead>Timestamp</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {consents.length === 0 ? (
                      <TableRow>
                        <TableCell colSpan={5} className="text-center text-muted-foreground">
                          No consent records found
                        </TableCell>
                      </TableRow>
                    ) : (
                      consents.map((consent) => (
                        <TableRow key={consent.id}>
                          <TableCell>{consent.email}</TableCell>
                          <TableCell>{consent.consentVersion}</TableCell>
                          <TableCell>
                            <Badge variant={consent.acceptedA ? 'default' : 'secondary'}>
                              {consent.acceptedA ? 'Yes' : 'No'}
                            </Badge>
                          </TableCell>
                          <TableCell>
                            <Badge variant={consent.acceptedB ? 'default' : 'secondary'}>
                              {consent.acceptedB ? 'Yes' : 'No'}
                            </Badge>
                          </TableCell>
                          <TableCell>
                            {new Date(consent.createdAt).toLocaleString()}
                          </TableCell>
                        </TableRow>
                      ))
                    )}
                  </TableBody>
                </Table>

                {/* Pagination */}
                <div className="flex items-center justify-end gap-2 mt-4">
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => setConsentsPage((p) => Math.max(1, p - 1))}
                    disabled={consentsPage === 1}
                  >
                    <ChevronLeft className="size-4" />
                  </Button>
                  <span className="text-sm text-muted-foreground">Page {consentsPage}</span>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => setConsentsPage((p) => p + 1)}
                    disabled={consents.length < ITEMS_PER_PAGE}
                  >
                    <ChevronRight className="size-4" />
                  </Button>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </main>
    </div>
  )
}
