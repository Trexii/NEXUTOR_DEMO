'use client'

import { useState } from 'react'
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { UserProfile } from '@/types/user'
import { Edit3, Loader2, Save } from 'lucide-react'
import { saveUserProfile } from '@/lib/db'
import { toast } from 'sonner'

interface ProfileEditDialogProps {
    profile: UserProfile
}

export default function ProfileEditDialog({ profile }: ProfileEditDialogProps) {
    const [open, setOpen] = useState(false)
    const [loading, setLoading] = useState(false)
    const [formData, setFormData] = useState({
        displayName: profile.displayName || '',
        aspiration: profile.aspiration || '',
        bio: profile.bio || '',
        institutionName: profile.institutionName || '',
        // Academic fields could be expanding here, keeping it simple for now
    })

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        setFormData({ ...formData, [e.target.name]: e.target.value })
    }

    const handleSave = async () => {
        setLoading(true)
        try {
            // Validate basic inputs
            if (!formData.displayName.trim()) {
                toast.error("Display name cannot be empty")
                setLoading(false)
                return
            }

            // Call Firestore update
            await saveUserProfile(profile.uid, {
                displayName: formData.displayName,
                aspiration: formData.aspiration,
                bio: formData.bio, // Ensure UserProfile type has bio, or use a custom field update
                institutionName: formData.institutionName
            } as Partial<UserProfile>) // Cast if bio isn't in UserProfile yet (it wasn't in the viewed file, might need to add it or ignore)

            toast.success("Profile updated successfully!")
            setOpen(false)
            // Trigger a reload? The hook should pick up changes if it listens to snapshots.
            // If strictly fetching once, might need to manually trigger SWR revalidation or similar.
            // For now, assume realtime or page refresh by user.
            if (typeof window !== 'undefined') {
                window.location.reload() // Simple way to refresh data for now
            }
        } catch (error) {
            console.error(error)
            toast.error("Failed to update profile")
        } finally {
            setLoading(false)
        }
    }

    return (
        <Dialog open={open} onOpenChange={setOpen}>
            <DialogTrigger asChild>
                <Button variant="outline" size="sm" className="gap-2">
                    <Edit3 className="w-4 h-4" /> Edit Profile
                </Button>
            </DialogTrigger>
            <DialogContent className="sm:max-w-[425px]">
                <DialogHeader>
                    <DialogTitle>Edit Profile</DialogTitle>
                </DialogHeader>
                <div className="grid gap-4 py-4">
                    <div className="grid gap-2">
                        <Label htmlFor="displayName">Display Name</Label>
                        <Input
                            id="displayName"
                            name="displayName"
                            value={formData.displayName}
                            onChange={handleChange}
                        />
                    </div>
                    <div className="grid gap-2">
                        <Label htmlFor="aspiration">Aspiration (Moonshot)</Label>
                        <Input
                            id="aspiration"
                            name="aspiration"
                            value={formData.aspiration}
                            onChange={handleChange}
                            placeholder="e.g. AI Researcher"
                        />
                    </div>
                    <div className="grid gap-2">
                        <Label htmlFor="institutionName">Institution</Label>
                        <Input
                            id="institutionName"
                            name="institutionName"
                            value={formData.institutionName}
                            onChange={handleChange}
                        />
                    </div>
                    <div className="grid gap-2">
                        <Label htmlFor="bio">About Me</Label>
                        <Textarea
                            id="bio"
                            name="bio"
                            value={formData.bio}
                            onChange={handleChange}
                            placeholder="Tell us a bit about yourself..."
                        />
                    </div>
                </div>
                <div className="flex justify-end gap-2">
                    <Button variant="outline" onClick={() => setOpen(false)}>Cancel</Button>
                    <Button onClick={handleSave} disabled={loading}>
                        {loading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                        Save Changes
                    </Button>
                </div>
            </DialogContent>
        </Dialog>
    )
}
