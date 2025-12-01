import React from 'react';
import { Course } from '../types';
import { Link } from 'react-router-dom';

interface CourseCardProps {
  course: Course;
}

const CourseCard: React.FC<CourseCardProps> = ({ course }) => {
  return (
    <div className="group flex flex-col overflow-hidden rounded-xl border border-gray-200/80 bg-white transition-all duration-300 hover:-translate-y-1 hover:shadow-lg dark:border-white/10 dark:bg-background-dark/50 dark:hover:shadow-primary/10">
      <Link to={`/course/${course.id}`} className="aspect-video w-full overflow-hidden block">
        <div 
          className="h-full w-full bg-cover bg-center transition-transform duration-300 group-hover:scale-105" 
          style={{ backgroundImage: `url("${course.image}")` }}
        />
      </Link>
      <div className="flex flex-1 flex-col p-4">
        <div className="mb-2 flex items-center gap-2">
          <span className={`rounded-full px-2 py-0.5 text-xs font-medium ${course.categoryColor} ${course.categoryTextColor}`}>
            {course.category}
          </span>
        </div>
        <Link to={`/course/${course.id}`}>
          <h3 className="text-base font-bold leading-snug text-gray-900 dark:text-white hover:text-primary transition-colors">
            {course.title}
          </h3>
        </Link>
        <p className="mt-2 flex-1 text-sm text-gray-500 dark:text-gray-400">
          {course.description}
        </p>
        <div className="mt-4 flex items-center gap-2">
          <div 
            className="h-6 w-6 rounded-full bg-cover bg-center" 
            style={{ backgroundImage: `url("${course.instructorAvatar}")` }}
          />
          <span className="text-xs font-medium text-gray-600 dark:text-gray-300">
            {course.instructorName}
          </span>
        </div>
        
        {course.price && (
           <div className="mt-4 flex items-center justify-between border-t border-gray-100 dark:border-gray-700 pt-3">
             <span className="text-lg font-bold text-gray-900 dark:text-white">{course.price}</span>
             <Link to={`/course/${course.id}`} className="text-sm font-semibold text-primary hover:underline">
               Ver Detalhes
             </Link>
           </div>
        )}

      </div>
    </div>
  );
};

export default CourseCard;