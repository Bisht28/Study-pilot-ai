"use client";

import { Navbar } from "@/components";
import { Typography, Card, CardBody, Button, Input } from "@material-tailwind/react";
import { useUser } from '@/contexts/UserContext';
import { useRouter } from 'next/navigation';
import { useState, useEffect } from 'react';
import { classSubjects, normalizeClass, chapterCount, SubjectInfo } from '@/data/subjects';

type Subject = SubjectInfo;

export default function DocsPage() {
  const { user, isLoading } = useUser();
  const router = useRouter();
  const [searchQuery, setSearchQuery] = useState('');
  const [subjects, setSubjects] = useState<Subject[]>([]);
  const [loading, setLoading] = useState(true);

  // Get user's class and board from preferences
  const userClass = normalizeClass(user?.preferences?.learning?.class);
  const userBoard = 'CBSE';

  useEffect(() => {
    if (!user) {
      // If not logged in, redirect to login or show message
      return;
    }

    setLoading(true);
    
    // Get subjects for user's class
    const classSubs = classSubjects[userClass] || [];
    setSubjects(classSubs);

    setLoading(false);
  }, [user, userClass]);

  const filteredSubjects = subjects.filter(subject =>
    subject.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    subject.description.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const getColorClasses = (color: string) => {
    const colorMap: { [key: string]: string } = {
      blue: 'bg-blue-100 text-blue-600',
      green: 'bg-green-100 text-green-600',
      purple: 'bg-gray-100 text-gray-900',
      orange: 'bg-orange-100 text-orange-600',
      indigo: 'bg-indigo-100 text-indigo-600',
      teal: 'bg-teal-100 text-teal-600',
      emerald: 'bg-emerald-100 text-emerald-600',
      rose: 'bg-rose-100 text-rose-600',
      amber: 'bg-amber-100 text-amber-600',
      violet: 'bg-violet-100 text-violet-600',
      pink: 'bg-pink-100 text-pink-600'
    };
    return colorMap[color] || 'bg-gray-100 text-gray-600';
  };

  const handleViewSubject = (subject: Subject) => {
    router.push(`/learning/${userClass}/${encodeURIComponent(subject.name.toLowerCase())}`);
  };


  if (isLoading) return <Navbar />;

  if (!user) {
    return (
      <>
        <Navbar />
        <div className="min-h-screen bg-gray-50 pt-20">
          <div className="container mx-auto px-4 py-12">
            <div className="text-center">
              <Typography variant="h3" className="mb-4">
                Please Login to Access Study Materials
              </Typography>
              <Typography color="gray" className="mb-6">
                You need to be logged in to view your personalized study materials.
              </Typography>
              <Button
                onClick={() => router.push('/auth/login')}
                className="bg-gray-900"
              >
                Go to Login
              </Button>
            </div>
          </div>
        </div>
      </>
    );
  }

  return (
    <>
      <Navbar />
      <div className="min-h-screen bg-gray-50 pt-20">
        <div className="container mx-auto px-4 py-12">
          {/* Header */}
          <div className="text-center mb-8">
            <Typography variant="h2" className="mb-4">
              Learning Materials
            </Typography>
            <Typography variant="lead" color="gray" className="mb-2">
              Class {userClass} - {userBoard} Board
            </Typography>
            <Typography color="gray" className="text-sm">
              Personalized content based on your class and board selection
            </Typography>
            <Button
              variant="text"
              onClick={() => router.push('/profile')}
              className="mt-4 text-gray-900"
            >
              <i className="fa-solid fa-edit mr-2"></i>
              Change Class/Board
            </Button>
          </div>

          {/* Search Bar */}
          <div className="max-w-2xl mx-auto mb-8">
            <Input
              label="Search subjects, videos, or books..."
              icon={<i className="fa-solid fa-search"></i>}
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="bg-white"
            />
          </div>

          {loading ? (
            <div className="text-center py-12">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-gray-900 mx-auto mb-4"></div>
              <Typography color="gray">Loading study materials...</Typography>
            </div>
          ) : (
            <>
              {/* Subjects Section */}
              <section className="mb-12">
                <div className="flex items-center justify-between mb-6">
                  <Typography variant="h4" className="font-bold">
                    Subjects ({filteredSubjects.length})
                  </Typography>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {filteredSubjects.map((subject, index) => (
                    <Card key={index} className="hover:shadow-lg transition-shadow cursor-pointer" onClick={() => handleViewSubject(subject)}>
                      <CardBody className="p-6">
                        <div className={`w-16 h-16 ${getColorClasses(subject.color)} rounded-xl flex items-center justify-center mb-4`}>
                          <i className={`fa-solid ${subject.icon} text-2xl`}></i>
                        </div>
                        <Typography variant="h5" className="mb-2">
                          {subject.name}
                        </Typography>
                        <Typography color="gray" className="mb-4 text-sm">
                          {subject.description}
                        </Typography>
                        <div className="flex items-center justify-between text-sm text-gray-600">
                          <span><i className="fa-solid fa-book mr-1"></i>{chapterCount(subject.name, userClass)} Chapters</span>
                          <span><i className="fa-solid fa-video mr-1"></i>Videos</span>
                        </div>
                      </CardBody>
                    </Card>
                  ))}
                </div>
              </section>

              {filteredSubjects.length === 0 && (
                <div className="text-center py-12">
                  <Typography variant="h5" className="mb-2">
                    No materials found
                  </Typography>
                  <Typography color="gray" className="mb-6">
                    Try adjusting your search or update your class/board in profile settings
                  </Typography>
                  <Button
                    onClick={() => router.push('/profile')}
                    className="bg-gray-900"
                  >
                    Update Profile
                  </Button>
                </div>
              )}
            </>
          )}
        </div>
      </div>
    </>
  );
}
