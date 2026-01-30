'use client'

import React, { useState } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { PageLayout } from '@/components/layout/page-layout'
import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { toast } from 'sonner'

export default function SignInPage() {
  const router = useRouter()
  const [isLoading, setIsLoading] = useState(false)
  const [signInData, setSignInData] = useState({ email: '', password: '' })
  const [signUpData, setSignUpData] = useState({ email: '', password: '', confirmPassword: '' })

  const handleSignIn = async (e: React.FormEvent) => {
    e.preventDefault()
    
    if (!signInData.email.includes('@')) {
      toast.error('Please enter a valid email address')
      return
    }
    if (!signInData.password) {
      toast.error('Please enter your password')
      return
    }

    setIsLoading(true)
    
    // Mock sign in - in production, call your auth API
    setTimeout(() => {
      toast.success('Welcome back!')
      setIsLoading(false)
      router.push('/create')
    }, 1000)
  }

  const handleSignUp = async (e: React.FormEvent) => {
    e.preventDefault()
    
    if (!signUpData.email.includes('@')) {
      toast.error('Please enter a valid email address')
      return
    }
    if (signUpData.password.length < 6) {
      toast.error('Password must be at least 6 characters')
      return
    }
    if (signUpData.password !== signUpData.confirmPassword) {
      toast.error('Passwords do not match')
      return
    }

    setIsLoading(true)
    
    // Mock sign up - in production, call your auth API
    setTimeout(() => {
      toast.success('Account created! Please check your email to verify.')
      setIsLoading(false)
    }, 1000)
  }

  return (
    <PageLayout>
      <div className="max-w-md mx-auto px-4 py-12 sm:py-16">
        <div className="text-center mb-8">
          <h1 className="font-serif text-2xl sm:text-3xl font-bold">Welcome Back</h1>
          <p className="text-muted-foreground mt-2">Sign in to access your masterpieces</p>
        </div>

        <Card className="p-6">
          <Tabs defaultValue="signin" className="w-full">
            <TabsList className="grid w-full grid-cols-2 mb-6">
              <TabsTrigger value="signin">Sign In</TabsTrigger>
              <TabsTrigger value="signup">Create Account</TabsTrigger>
            </TabsList>

            <TabsContent value="signin">
              <p className="text-sm text-muted-foreground mb-6">
                Already purchased? Sign in with your order email
              </p>

              <form onSubmit={handleSignIn} className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="signin-email">Email</Label>
                  <Input
                    id="signin-email"
                    type="email"
                    placeholder="you@example.com"
                    value={signInData.email}
                    onChange={(e) => setSignInData(prev => ({ ...prev, email: e.target.value }))}
                  />
                </div>

                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <Label htmlFor="signin-password">Password</Label>
                    <Link href="/forgot-password" className="text-sm text-muted-foreground hover:text-foreground">
                      Forgot your password?
                    </Link>
                  </div>
                  <Input
                    id="signin-password"
                    type="password"
                    placeholder="********"
                    value={signInData.password}
                    onChange={(e) => setSignInData(prev => ({ ...prev, password: e.target.value }))}
                  />
                </div>

                <Button
                  type="submit"
                  className="w-full bg-foreground text-background hover:bg-foreground/90"
                  disabled={isLoading}
                >
                  {isLoading ? 'Signing in...' : 'Sign In'}
                </Button>

                <p className="text-sm text-center text-muted-foreground">
                  Don&apos;t have an account?{' '}
                  <button
                    type="button"
                    className="text-foreground hover:underline"
                    onClick={() => document.querySelector<HTMLButtonElement>('[data-value="signup"]')?.click()}
                  >
                    Sign up
                  </button>
                </p>
              </form>
            </TabsContent>

            <TabsContent value="signup">
              <form onSubmit={handleSignUp} className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="signup-email">Email</Label>
                  <Input
                    id="signup-email"
                    type="email"
                    placeholder="you@example.com"
                    value={signUpData.email}
                    onChange={(e) => setSignUpData(prev => ({ ...prev, email: e.target.value }))}
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="signup-password">Password</Label>
                  <Input
                    id="signup-password"
                    type="password"
                    placeholder="********"
                    value={signUpData.password}
                    onChange={(e) => setSignUpData(prev => ({ ...prev, password: e.target.value }))}
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="signup-confirm">Confirm Password</Label>
                  <Input
                    id="signup-confirm"
                    type="password"
                    placeholder="********"
                    value={signUpData.confirmPassword}
                    onChange={(e) => setSignUpData(prev => ({ ...prev, confirmPassword: e.target.value }))}
                  />
                </div>

                <Button
                  type="submit"
                  className="w-full bg-foreground text-background hover:bg-foreground/90"
                  disabled={isLoading}
                >
                  {isLoading ? 'Creating account...' : 'Create Account'}
                </Button>

                <p className="text-sm text-center text-muted-foreground">
                  Already have an account?{' '}
                  <button
                    type="button"
                    className="text-foreground hover:underline"
                    onClick={() => document.querySelector<HTMLButtonElement>('[data-value="signin"]')?.click()}
                  >
                    Sign in
                  </button>
                </p>
              </form>
            </TabsContent>
          </Tabs>
        </Card>

        <p className="text-sm text-muted-foreground text-center mt-6 max-w-sm mx-auto">
          Purchased a portrait? Sign in with the email address you used at checkout to view your order and download your artwork.
        </p>
      </div>
    </PageLayout>
  )
}
