import { useAuthStore } from '@/store/authStore';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/Card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/Avatar';
import { Progress } from '@/components/ui/Progress';

export default function ProfilePage() {
  const { user } = useAuthStore();

  if (!user) return null;

  const getInitials = (firstName: string, lastName: string) => {
    return `${firstName[0]}${lastName[0]}`.toUpperCase();
  };

  // Mock philosophical alignment data
  const alignments = [
    { name: 'Stoicism', score: 85 },
    { name: 'Existentialism', score: 60 },
    { name: 'Buddhism', score: 70 },
    { name: 'Epicureanism', score: 45 },
    { name: 'Humanism', score: 55 },
    { name: 'Pragmatism', score: 75 },
  ];

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold mb-2">Your Profile</h1>
        <p className="text-muted-foreground">Manage your account and track your progress</p>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        {/* Profile Info */}
        <Card>
          <CardHeader>
            <CardTitle>Personal Information</CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="flex items-center gap-4">
              <Avatar className="h-20 w-20">
                <AvatarImage src={user.avatar} alt={`${user.firstName} ${user.lastName}`} />
                <AvatarFallback className="text-xl">
                  {getInitials(user.firstName, user.lastName)}
                </AvatarFallback>
              </Avatar>
              <div>
                <h3 className="text-xl font-semibold">
                  {user.firstName} {user.lastName}
                </h3>
                <p className="text-muted-foreground">{user.email}</p>
              </div>
            </div>

            <div className="space-y-2">
              <div>
                <span className="text-sm font-medium">Bio</span>
                <p className="text-sm text-muted-foreground">
                  {user.bio || 'No bio yet'}
                </p>
              </div>
              {user.location && (
                <div>
                  <span className="text-sm font-medium">Location</span>
                  <p className="text-sm text-muted-foreground">{user.location}</p>
                </div>
              )}
              {user.profession && (
                <div>
                  <span className="text-sm font-medium">Profession</span>
                  <p className="text-sm text-muted-foreground">{user.profession}</p>
                </div>
              )}
            </div>
          </CardContent>
        </Card>

        {/* Philosophical Alignment */}
        <Card>
          <CardHeader>
            <CardTitle>Philosophical Alignment</CardTitle>
            <CardDescription>Your affinity with different philosophies</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {alignments.map((alignment) => (
              <div key={alignment.name} className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span className="font-medium">{alignment.name}</span>
                  <span className="text-muted-foreground">{alignment.score}%</span>
                </div>
                <Progress value={alignment.score} />
              </div>
            ))}
          </CardContent>
        </Card>
      </div>

      {/* Learning Stats */}
      <Card>
        <CardHeader>
          <CardTitle>Learning Statistics</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid gap-4 md:grid-cols-4">
            <div className="text-center p-4 rounded-lg border">
              <div className="text-3xl font-bold text-primary">2</div>
              <div className="text-sm text-muted-foreground">Active Paths</div>
            </div>
            <div className="text-center p-4 rounded-lg border">
              <div className="text-3xl font-bold text-primary">12</div>
              <div className="text-sm text-muted-foreground">Modules Completed</div>
            </div>
            <div className="text-center p-4 rounded-lg border">
              <div className="text-3xl font-bold text-primary">45</div>
              <div className="text-sm text-muted-foreground">AI Conversations</div>
            </div>
            <div className="text-center p-4 rounded-lg border">
              <div className="text-3xl font-bold text-primary">7</div>
              <div className="text-sm text-muted-foreground">Day Streak</div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
