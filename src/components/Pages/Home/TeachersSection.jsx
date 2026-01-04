import React from 'react';
import { Award, Users, Star, BookOpen, MessageSquare, Trophy } from 'lucide-react';

const TeachersSection = () => {
  const teachers = [
    {
      id: 1,
      name: 'Dr. Ram Prasad',
      designation: 'Lok Sewa Expert',
      experience: '15+ Years',
      students: '10,000+',
      successRate: '92%',
      imageColor: 'from-blue-500 to-cyan-500',
      specialties: ['Nayab Subba', 'Kharidar', 'Section Officer'],
    },
    {
      id: 2,
      name: 'Prof. Sita Sharma',
      designation: 'Management Guru',
      experience: '12+ Years',
      students: '8,500+',
      successRate: '95%',
      imageColor: 'from-purple-500 to-pink-500',
      specialties: ['MBA', 'BBA', 'CMAT'],
    },
    {
      id: 3,
      name: 'Er. Krishna Bahadur',
      designation: 'IOE Entrance Specialist',
      experience: '10+ Years',
      students: '7,200+',
      successRate: '89%',
      imageColor: 'from-green-500 to-emerald-500',
      specialties: ['IOE', 'BSc CSIT', 'Engineering'],
    },
    {
      id: 4,
      name: 'Dr. Anita Thapa',
      designation: 'Medical Entrance Expert',
      experience: '14+ Years',
      students: '9,300+',
      successRate: '91%',
      imageColor: 'from-red-500 to-orange-500',
      specialties: ['MBBS', 'CEE', 'Nursing'],
    },
    {
      id: 5,
      name: 'Mr. Rajesh Kumar',
      designation: 'IT & Programming Expert',
      experience: '8+ Years',
      students: '6,800+',
      successRate: '94%',
      imageColor: 'from-indigo-500 to-blue-500',
      specialties: ['Web Dev', 'Python', 'Data Science'],
    },
    {
      id: 6,
      name: 'Ms. Priya Joshi',
      designation: 'Banking & Finance Expert',
      experience: '11+ Years',
      students: '5,900+',
      successRate: '87%',
      imageColor: 'from-yellow-500 to-amber-500',
      specialties: ['NRB', 'RBB', 'Insurance'],
    },
  ];

  return (
    <section className="py-20 bg-gradient-to-br from-gray-50 to-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center px-4 py-2 bg-gradient-to-r from-blue-100 to-purple-100 text-blue-700 rounded-full mb-4">
            <Award className="h-5 w-5 mr-2" />
            <span className="font-bold">MEET OUR EXPERT FACULTY</span>
          </div>
          <h2 className="text-4xl font-bold text-gray-900 mb-4">
            Learn from Nepal's <span className="text-blue-600">Top Educators</span>
          </h2>
          <p className="text-gray-600 text-lg max-w-3xl mx-auto">
            Industry experts with proven track records of student success
          </p>
        </div>

        {/* Teachers Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          {teachers.map((teacher) => (
            <div
              key={teacher.id}
              className="bg-white rounded-2xl shadow-xl overflow-hidden hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2"
            >
              {/* Teacher Image */}
              <div className={`h-48 bg-gradient-to-r ${teacher.imageColor} relative`}>
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="h-32 w-32 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center">
                    <div className="h-24 w-24 bg-white rounded-full flex items-center justify-center text-3xl font-bold">
                      {teacher.name.split(' ').map(n => n[0]).join('')}
                    </div>
                  </div>
                </div>
                
                {/* Experience Badge */}
                <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full">
                  <span className="font-bold text-gray-900">{teacher.experience}</span>
                </div>
              </div>

              {/* Teacher Info */}
              <div className="p-6">
                <h3 className="text-xl font-bold text-gray-900 mb-1">{teacher.name}</h3>
                <p className="text-blue-600 font-medium mb-4">{teacher.designation}</p>
                
                {/* Stats */}
                <div className="grid grid-cols-2 gap-4 mb-6">
                  <div className="bg-gray-50 p-3 rounded-lg">
                    <div className="flex items-center text-gray-600 mb-1">
                      <Users className="h-4 w-4 mr-2" />
                      <span className="text-sm">Students</span>
                    </div>
                    <div className="text-lg font-bold text-gray-900">{teacher.students}</div>
                  </div>
                  <div className="bg-gray-50 p-3 rounded-lg">
                    <div className="flex items-center text-gray-600 mb-1">
                      <Trophy className="h-4 w-4 mr-2" />
                      <span className="text-sm">Success Rate</span>
                    </div>
                    <div className="text-lg font-bold text-green-600">{teacher.successRate}</div>
                  </div>
                </div>

                {/* Specialties */}
                <div className="mb-6">
                  <p className="text-sm text-gray-600 mb-2">Specializes in:</p>
                  <div className="flex flex-wrap gap-2">
                    {teacher.specialties.map((spec, idx) => (
                      <span
                        key={idx}
                        className="px-3 py-1 bg-blue-50 text-blue-700 text-sm rounded-full"
                      >
                        {spec}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="flex space-x-3">
                  <button className="flex-1 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors">
                    View Profile
                  </button>
                  <button className="px-4 py-2 border border-blue-600 text-blue-600 rounded-lg hover:bg-blue-50 transition-colors">
                    <MessageSquare className="h-5 w-5" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Overall Stats */}
        <div className="bg-gradient-to-r from-blue-600 to-purple-600 rounded-2xl p-8 text-white">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="text-5xl font-bold mb-2">200+</div>
              <div className="text-blue-200">Expert Teachers</div>
            </div>
            <div className="text-center">
              <div className="text-5xl font-bold mb-2">95%</div>
              <div className="text-blue-200">Success Rate</div>
            </div>
            <div className="text-center">
              <div className="text-5xl font-bold mb-2">50K+</div>
              <div className="text-blue-200">Happy Students</div>
            </div>
            <div className="text-center">
              <div className="text-5xl font-bold mb-2">85%</div>
              <div className="text-blue-200">Placement Rate</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default TeachersSection;