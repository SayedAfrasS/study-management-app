import { useState, useEffect } from 'react';
import { getSubjects } from '../services/subjectService';
import Card from '../components/Card';
import Input from '../components/Input';
import Button from '../components/Button';

const GPA = () => {
  const [subjects, setSubjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [targetCGPA, setTargetCGPA] = useState('');
  const [previousCGPA, setPreviousCGPA] = useState('');
  const [completedCredits, setCompletedCredits] = useState('');
  const [calculation, setCalculation] = useState(null);

  useEffect(() => {
    fetchSubjects();
  }, []);

  const fetchSubjects = async () => {
    try {
      const data = await getSubjects();
      setSubjects(data.filter(s => s.isActive));
    } catch (error) {
      console.error('Error fetching subjects:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleCalculate = () => {
    const target = parseFloat(targetCGPA);
    const previous = parseFloat(previousCGPA) || 0;
    const completed = parseFloat(completedCredits) || 0;

    if (isNaN(target) || target < 0 || target > 10) {
      alert('Please enter a valid target CGPA between 0 and 10');
      return;
    }

    if (previous < 0 || previous > 10) {
      alert('Please enter a valid previous CGPA between 0 and 10');
      return;
    }

    if (completed < 0) {
      alert('Completed credits cannot be negative');
      return;
    }

    // Calculate current semester credits
    const currentCredits = subjects.reduce((sum, subject) => sum + subject.credits, 0);

    if (currentCredits === 0) {
      alert('Please add subjects to calculate GPA');
      return;
    }

    // If semester 1, previous CGPA is 0 and completed credits is 0
    const isSemester1 = completed === 0;
    const actualPrevious = isSemester1 ? 0 : previous;
    
    // Calculate required GPA
    const requiredGPA = ((target * (completed + currentCredits)) - (actualPrevious * completed)) / currentCredits;
    const isAchievable = requiredGPA <= 10;

    // Calculate subject breakdown
    const totalCredits = completed + currentCredits;
    const subjectsWithPercentage = subjects.map(subject => ({
      ...subject,
      creditPercentage: ((subject.credits / currentCredits) * 100).toFixed(1)
    }));

    setCalculation({
      targetCGPA: target,
      previousCGPA: actualPrevious,
      completedCredits: completed,
      currentCredits,
      requiredGPA,
      isAchievable,
      subjects: subjectsWithPercentage,
      isSemester1
    });
  };

  if (loading) {
    return (
      <div className="page-container">
        <div className="flex justify-center items-center h-64">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-black"></div>
        </div>
      </div>
    );
  }

  return (
    <div className="page-container">
      <h1 className="page-title">GPA Calculator</h1>

      {/* Input Form */}
      <Card className="mb-8">
        <h2 className="font-semibold text-lg text-black mb-4">Enter Your Details</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
          <Input
            label="Target CGPA"
            type="number"
            value={targetCGPA}
            onChange={(e) => setTargetCGPA(e.target.value)}
            min="0"
            max="10"
            step="0.01"
            placeholder="e.g., 8.5"
            required
          />
          <Input
            label="Previous CGPA"
            type="number"
            value={previousCGPA}
            onChange={(e) => setPreviousCGPA(e.target.value)}
            min="0"
            max="10"
            step="0.01"
            placeholder="0 for Sem 1"
          />
          <Input
            label="Completed Credits"
            type="number"
            value={completedCredits}
            onChange={(e) => setCompletedCredits(e.target.value)}
            min="0"
            step="0.5"
            placeholder="0 for Sem 1"
          />
        </div>
        <Button onClick={handleCalculate} className="w-full md:w-auto">
          Calculate Required GPA
        </Button>
        {subjects.length === 0 && (
          <p className="text-sm text-gray-600 mt-3">
            ⚠️ Please add active subjects from the Subjects page to calculate your GPA.
          </p>
        )}
      </Card>

      {calculation && (
        <>
          {/* Summary Cards */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
            <Card>
              <div className="text-center">
                <p className="text-sm text-gray-600 mb-1">Previous CGPA</p>
                <p className="text-3xl font-bold text-black">{calculation.previousCGPA.toFixed(2)}</p>
                {calculation.isSemester1 && (
                  <p className="text-xs text-gray-500 mt-1">Semester 1</p>
                )}
              </div>
            </Card>
            <Card>
              <div className="text-center">
                <p className="text-sm text-gray-600 mb-1">Target CGPA</p>
                <p className="text-3xl font-bold text-black">{calculation.targetCGPA.toFixed(2)}</p>
              </div>
            </Card>
            <Card>
              <div className="text-center">
                <p className="text-sm text-gray-600 mb-1">Current Credits</p>
                <p className="text-3xl font-bold text-black">{calculation.currentCredits}</p>
              </div>
            </Card>
            <Card className={`${calculation.isAchievable ? 'border-black' : 'border-gray-900'}`}>
              <div className="text-center">
                <p className="text-sm text-gray-600 mb-1">Required GPA</p>
                <p className={`text-3xl font-bold ${calculation.isAchievable ? 'text-black' : 'text-gray-900'}`}>
                  {calculation.requiredGPA.toFixed(2)}
                </p>
              </div>
            </Card>
          </div>

          {/* Status Message */}
          <Card className="mb-8">
            {calculation.isAchievable ? (
              <div className="text-center">
                <p className="text-lg font-medium text-black mb-2">
                  You need a GPA of <span className="font-bold">{calculation.requiredGPA.toFixed(2)}</span> this semester to reach your target CGPA of {calculation.targetCGPA.toFixed(2)}
                </p>
                <p className="text-gray-600">
                  {calculation.requiredGPA <= 7 ? "This is very achievable! " : calculation.requiredGPA <= 8.5 ? "This requires good effort. " : "This will require excellent performance in all subjects. "}
                  Focus on high-credit subjects for maximum impact.
                </p>
              </div>
            ) : (
              <div className="text-center">
                <p className="text-lg font-medium text-gray-900 mb-2">
                  Target CGPA of {calculation.targetCGPA.toFixed(2)} is not achievable this semester
                </p>
                <p className="text-gray-600">
                  Even with a perfect GPA of 10, you can only reach a CGPA of{' '}
                  {((calculation.previousCGPA * calculation.completedCredits + 10 * calculation.currentCredits) / (calculation.completedCredits + calculation.currentCredits)).toFixed(2)}
                </p>
              </div>
            )}
          </Card>

          {/* Subject Breakdown */}
          {calculation.subjects.length > 0 && (
            <>
              <h2 className="section-title">Subject Credit Distribution</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {calculation.subjects.map((subject) => (
                  <Card key={subject._id}>
                    <div className="mb-3">
                      <h3 className="font-semibold text-black">{subject.name}</h3>
                    </div>
                    <div className="space-y-2">
                      <div className="flex justify-between text-sm">
                        <span className="text-gray-600">Credits:</span>
                        <span className="font-medium">{subject.credits}</span>
                      </div>
                      <div className="flex justify-between text-sm">
                        <span className="text-gray-600">Weight:</span>
                        <span className="font-medium">{subject.creditPercentage}%</span>
                      </div>
                    </div>
                    <div className="mt-3">
                      <div className="w-full bg-gray-200 rounded-full h-2">
                        <div 
                          className="bg-black h-2 rounded-full transition-all duration-300"
                          style={{ width: `${subject.creditPercentage}%` }}
                        />
                      </div>
                    </div>
                  </Card>
                ))}
              </div>

              {/* Tips */}
              <Card className="mt-8">
                <h3 className="font-semibold text-black mb-3">Tips to Achieve Your Target</h3>
                <ul className="space-y-2 text-sm text-gray-700">
                  <li>• Prioritize subjects with higher credits - they have more impact on your overall GPA</li>
                  <li>• Maintain consistent performance across all subjects</li>
                  <li>• Focus extra effort on subjects where you typically struggle</li>
                  {calculation.isSemester1 && (
                    <li>• This is your first semester - build a strong foundation for your CGPA!</li>
                  )}
                </ul>
              </Card>
            </>
          )}
        </>
      )}
    </div>
  );
};

export default GPA;
