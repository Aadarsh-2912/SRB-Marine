import React, { useState, useEffect } from 'react';
import { GraduationCap, ChevronLeft, ChevronRight, Flag, Eye, Calculator, X } from 'lucide-react';

interface Question {
  id: number;
  text: string;
  options: {
    id: string;
    text: string;
    description: string;
  }[];
  answered: boolean;
  flagged: boolean;
  selectedAnswer?: string;
}

const ExamPage: React.FC = () => {
  const [currentQuestion, setCurrentQuestion] = useState(1);
  const [timeRemaining, setTimeRemaining] = useState(1200);
  const [selectedAnswer, setSelectedAnswer] = useState<string>('');
  const [studentData, setStudentData] = useState({ studentId: '', name: '' });
  const [questions, setQuestions] = useState<Question[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [showCalculator, setShowCalculator] = useState(false);
  const [showReview, setShowReview] = useState(false);
  const [calculatorDisplay, setCalculatorDisplay] = useState('0');
  const [calculatorMemory, setCalculatorMemory] = useState(0);
  const [calculatorHistory, setCalculatorHistory] = useState<string[]>([]);

  const [questionStates, setQuestionStates] = useState(questions);

  // Fetch student data from session storage and questions from API
  useEffect(() => {
    const fetchData = async () => {
      try {
        // Fetch student data from session storage
        const sessionData = sessionStorage.getItem('studentSession');
        if (sessionData) {
          const parsedData = JSON.parse(sessionData);
          setStudentData({
            studentId: parsedData.studentId || '',
            name: parsedData.name || ''
          });
        }

        // Fetch questions from API
        const response = await fetch('http://localhost:5000/api/questions');
        const data = await response.json();
        
        if (data.success) {
          // Transform the data to match our Question interface
          const transformedQuestions = data.data.map((q: any, index: number) => ({
            id: index + 1,
            text: q.question,
            options: [
              { id: 'A', text: q.choiceA, description: '' },
              { id: 'B', text: q.choiceB, description: '' },
              { id: 'C', text: q.choiceC, description: '' },
              { id: 'D', text: q.choiceD, description: '' }
            ],
            answered: false,
            flagged: false
          }));
          
          setQuestions(transformedQuestions);
          setQuestionStates(transformedQuestions);
        }
      } catch (error) {
        console.error('Error fetching data:', error);
      } finally {
        setIsLoading(false);
      }
    };

    fetchData();
  }, []);

  // Timer effect
  useEffect(() => {
    const timer = setInterval(() => {
      setTimeRemaining(prev => prev > 0 ? prev - 1 : 0);
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const formatTime = (seconds: number) => {
    const hours = Math.floor(seconds / 3600);
    const minutes = Math.floor((seconds % 3600) / 60);
    const secs = seconds % 60;
    return `${hours.toString().padStart(2, '0')}:${minutes.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const handleAnswerSelect = (answerId: string) => {
    setSelectedAnswer(answerId);
    setQuestionStates(prev => 
      prev.map(q => 
        q.id === currentQuestion 
          ? { ...q, answered: true, selectedAnswer: answerId }
          : q
      )
    );
  };

  const handleFlagToggle = () => {
    setQuestionStates(prev => 
      prev.map(q => 
        q.id === currentQuestion 
          ? { ...q, flagged: !q.flagged }
          : q
      )
    );
  };

  const navigateToQuestion = (questionNumber: number) => {
    setCurrentQuestion(questionNumber);
    const question = questionStates.find(q => q.id === questionNumber);
    setSelectedAnswer(question?.selectedAnswer || '');
  };

  const handlePrevious = () => {
    if (currentQuestion > 1) {
      navigateToQuestion(currentQuestion - 1);
    }
  };

  const handleNext = () => {
    if (currentQuestion < 20) {
      navigateToQuestion(currentQuestion + 1);
    }
  };

  const handleSubmitExam = async () => {
    try {
      // Prepare answers object
      const answers = {};
      questionStates.forEach(question => {
        if (question.selectedAnswer) {
          answers[question.id] = question.selectedAnswer;
        }
      });

      // Get student data from session
      const sessionData = sessionStorage.getItem('studentSession');
      if (!sessionData) {
        alert('Session data not found. Please login again.');
        return;
      }

      const studentSession = JSON.parse(sessionData);

      // Submit exam results
      const response = await fetch('http://localhost:5000/api/results/submit', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          studentId: studentSession.studentId,
          studentName: studentSession.name,
          phoneNumber: studentSession.phoneNumber,
          dateOfBirth: studentSession.dateOfBirth,
          answers: answers
        })
      });

      const data = await response.json();

      if (data.success) {
        // Store results in session for display
        sessionStorage.setItem('examResults', JSON.stringify(data.data));
        
        // Navigate to submitted page
        window.location.href = '/submitted';
      } else {
        alert('Failed to submit exam. Please try again.');
      }
    } catch (error) {
      console.error('Error submitting exam:', error);
      alert('Network error. Please check your connection and try again.');
    }
  };

  const getQuestionStatus = (question: Question) => {
    if (question.answered) return 'answered';
    if (question.flagged) return 'flagged';
    return 'unanswered';
  };

  const getQuestionButtonClass = (question: Question, isCurrent: boolean) => {
    const baseClass = "font-medium rounded border-2 transition-all duration-200 hover:scale-110 hover:shadow-lg";
    
    if (isCurrent) {
      return `${baseClass} bg-gray-800 text-white border-gray-800 hover:scale-110 hover:shadow-lg`;
    }
    
    const status = getQuestionStatus(question);
    switch (status) {
      case 'answered':
        return `${baseClass} bg-green-600 text-white border-green-600 hover:scale-110 hover:shadow-lg`;
      case 'flagged':
        return `${baseClass} bg-orange-500 text-white border-orange-500 hover:scale-110 hover:shadow-lg`;
      default:
        return `${baseClass} bg-white text-gray-700 border-gray-300 hover:border-gray-400 hover:scale-110 hover:shadow-lg`;
    }
  };

  // Calculator functions
  const handleCalculatorInput = (value: string) => {
    if (calculatorDisplay === '0' && value !== '.') {
      setCalculatorDisplay(value);
    } else {
      setCalculatorDisplay(calculatorDisplay + value);
    }
  };

  const handleCalculatorOperation = (operation: string) => {
    const currentValue = parseFloat(calculatorDisplay);
    setCalculatorHistory([...calculatorHistory, `${calculatorDisplay} ${operation}`]);
    setCalculatorDisplay('0');
    setCalculatorMemory(currentValue);
  };

  const handleCalculatorEquals = () => {
    const currentValue = parseFloat(calculatorDisplay);
    const history = [...calculatorHistory, calculatorDisplay];
    setCalculatorHistory(history);
    
    // Simple calculation (you can expand this for more complex operations)
    const result = currentValue; // Placeholder for actual calculation
    setCalculatorDisplay(result.toString());
  };

  const handleCalculatorClear = () => {
    setCalculatorDisplay('0');
    setCalculatorMemory(0);
    setCalculatorHistory([]);
  };

  const handleCalculatorScientific = (operation: string) => {
    const currentValue = parseFloat(calculatorDisplay);
    let result = 0;
    
    switch (operation) {
      case 'sin':
        result = Math.sin(currentValue * Math.PI / 180);
        break;
      case 'cos':
        result = Math.cos(currentValue * Math.PI / 180);
        break;
      case 'tan':
        result = Math.tan(currentValue * Math.PI / 180);
        break;
      case 'log':
        result = Math.log10(currentValue);
        break;
      case 'ln':
        result = Math.log(currentValue);
        break;
      case 'sqrt':
        result = Math.sqrt(currentValue);
        break;
      case 'square':
        result = currentValue * currentValue;
        break;
      case 'factorial':
        result = Array.from({length: currentValue}, (_, i) => i + 1).reduce((a, b) => a * b, 1);
        break;
      default:
        result = currentValue;
    }
    
    setCalculatorDisplay(result.toString());
    setCalculatorHistory([...calculatorHistory, `${operation}(${currentValue}) = ${result}`]);
  };

  const currentQuestionData = questionStates.find(q => q.id === currentQuestion);
  const answeredCount = questionStates.filter(q => q.answered).length;
  const flaggedCount = questionStates.filter(q => q.flagged).length;
  const unansweredCount = questionStates.filter(q => !q.answered).length;

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center" style={{backgroundColor: '#EBF7F5'}}>
        <div className="text-center">
          <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-gray-900 mx-auto"></div>
          <p className="mt-4 text-lg text-gray-600">Loading exam questions...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen" style={{backgroundColor: '#EBF7F5'}}>
      {/* Header */}
      <header className="shadow-sm border-b" style={{backgroundColor: '#064D51'}}>
        <div className="max-w-7xl mx-auto px-2 sm:px-4 lg:px-8">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center py-2 sm:py-0 sm:h-16 space-y-2 sm:space-y-0">
            <div className="flex items-center space-x-2">
              <img src="/SRB-Marine-1001.png" alt="SRB Marine Logo" className="h-6 w-6 sm:h-8 sm:w-8" />
              <span className="text-base sm:text-xl font-semibold text-white">SRB Marine Examination</span>
            </div>
            <div className="flex flex-col sm:flex-row items-start sm:items-center space-y-1 sm:space-y-0 sm:space-x-4 text-xs sm:text-sm">
              <span className="text-white">Student ID: {studentData.studentId}</span>
              <span className="text-white">{studentData.name}</span>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-2 sm:px-4 lg:px-8 py-3 sm:py-6">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-3 sm:gap-6">
          {/* Question Panel */}
          <div className="lg:col-span-3">
            <div className="bg-white rounded-lg shadow-sm">
              {/* Question Header */}
              <div className="border-b px-3 sm:px-6 py-3 sm:py-4">
                <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-3 sm:mb-4 space-y-2 sm:space-y-0">
                  <div>
                    <h1 className="text-lg sm:text-xl font-semibold text-gray-900">General Aptitude Examination</h1>
                    <p className="text-xs sm:text-sm text-gray-600 text-left">Date: {new Date().toLocaleDateString('en-US', { 
                      year: 'numeric', 
                      month: 'long', 
                      day: 'numeric' 
                    })}</p>
                  </div>
                  <div className="text-right">
                    <div className="text-xl sm:text-2xl font-bold text-gray-900">{formatTime(timeRemaining)}</div>
                    <div className="text-xs text-gray-500">Time Remaining</div>
                  </div>
                </div>
                
                <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center text-xs sm:text-sm text-gray-600 space-y-1 sm:space-y-0">
                  <div>
                    <span className="font-medium">Total Questions: 20</span>
                    <span className="ml-2 sm:ml-4">Max Marks: 20</span>
                  </div>
                  <div>
                    <span className="font-medium">Instructions: </span>
                    <span>Select one correct answer for each question</span>
                  </div>
                </div>
              </div>

              {/* Question Navigation */}
              <div className="px-3 sm:px-6 py-3 sm:py-4 border-b">
                <div className="flex justify-between items-center">
                  <div className="flex items-center space-x-2 sm:space-x-4">
                    <span className="text-xs sm:text-sm font-medium text-gray-700">Question {currentQuestion} of 20</span>
                    <div className="flex items-center space-x-1 sm:space-x-2">
                      <button
                        onClick={handlePrevious}
                        disabled={currentQuestion === 1}
                        className="p-1 rounded hover:bg-gray-100 disabled:opacity-50 disabled:cursor-not-allowed"
                      >
                        <ChevronLeft className="h-3 w-3 sm:h-4 sm:w-4" />
                      </button>
                      <button
                        onClick={handleNext}
                        disabled={currentQuestion === 20}
                        className="p-1 rounded hover:bg-gray-100 disabled:opacity-50 disabled:cursor-not-allowed"
                      >
                        <ChevronRight className="h-3 w-3 sm:h-4 sm:w-4" />
                      </button>
                    </div>
                  </div>
                </div>

                {/* Question Grid */}
                <div className="mt-3 sm:mt-4">
                  <div className="grid grid-cols-5 sm:grid-cols-10 gap-1 sm:gap-2 mb-3 sm:mb-4">
                    {questionStates.slice(0, 10).map((question) => (
                      <button
                        key={question.id}
                        onClick={() => navigateToQuestion(question.id)}
                        className={`${getQuestionButtonClass(question, question.id === currentQuestion)} w-8 h-8 sm:w-10 sm:h-10 text-xs sm:text-sm`}
                      >
                        {question.id}
                      </button>
                    ))}
                  </div>
                  <div className="grid grid-cols-5 sm:grid-cols-10 gap-1 sm:gap-2">
                    {questionStates.slice(10, 20).map((question) => (
                      <button
                        key={question.id}
                        onClick={() => navigateToQuestion(question.id)}
                        className={`${getQuestionButtonClass(question, question.id === currentQuestion)} w-8 h-8 sm:w-10 sm:h-10 text-xs sm:text-sm`}
                      >
                        {question.id}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Legend */}
                <div className="flex flex-wrap items-center gap-3 md:gap-6 mt-4 text-xs">
                  <div className="flex items-center space-x-1">
                    <div className="w-3 h-3 bg-green-600 rounded"></div>
                    <span>Answered</span>
                  </div>
                  <div className="flex items-center space-x-1">
                    <div className="w-3 h-3 bg-gray-800 rounded"></div>
                    <span>Current</span>
                  </div>
                  <div className="flex items-center space-x-1">
                    <div className="w-3 h-3 bg-white border border-gray-300 rounded"></div>
                    <span>Unanswered</span>
                  </div>
                  <div className="flex items-center space-x-1">
                    <div className="w-3 h-3 bg-orange-500 rounded"></div>
                    <span>Flagged</span>
                  </div>
                </div>
              </div>

                              {/* Question Content */}
                <div className="p-3 sm:p-6">
                  <div className="mb-4 sm:mb-6">
                    <div className="flex justify-between items-start mb-3 sm:mb-4">
                      <h2 className="text-base sm:text-lg font-medium text-gray-900">
                        Question {currentQuestion} <span className="text-xs sm:text-sm font-normal text-gray-500">(1 mark)</span>
                      </h2>
                    </div>
                    <p className="text-gray-800 mb-4 sm:mb-6 text-left text-sm sm:text-base">{currentQuestionData?.text}</p>

                  {/* Answer Options */}
                  <div className="space-y-2 sm:space-y-3">
                    {currentQuestionData?.options.map((option) => (
                      <label
                        key={option.id}
                        className="flex items-start space-x-2 sm:space-x-3 p-3 sm:p-4 border rounded-lg hover:bg-gray-50 cursor-pointer"
                      >
                        <input
                          type="radio"
                          name="answer"
                          value={option.id}
                          checked={selectedAnswer === option.id}
                          onChange={() => handleAnswerSelect(option.id)}
                          className="mt-1 h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300"
                        />
                        <div className="flex-1">
                          <div className="font-medium text-gray-900 text-left text-sm sm:text-base">{option.id}. {option.text}</div>
                          <div className="text-xs sm:text-sm text-gray-600 mt-1 text-left">{option.description}</div>
                        </div>
                      </label>
                    ))}
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center pt-4 sm:pt-6 border-t space-y-3 sm:space-y-0">
                  <button
                    onClick={handleFlagToggle}
                    className={`flex items-center space-x-2 px-3 sm:px-4 py-2 rounded font-medium transition-colors text-sm sm:text-base ${
                      currentQuestionData?.flagged
                        ? 'bg-orange-100 text-orange-700 border border-orange-300'
                        : 'bg-gray-100 text-gray-700 border border-gray-300 hover:bg-gray-200'
                    }`}
                  >
                    <Flag className="h-3 w-3 sm:h-4 sm:w-4" />
                    <span>{currentQuestionData?.flagged ? 'Unflag' : 'Flag for Review'}</span>
                  </button>

                  <div className="flex space-x-2 sm:space-x-3">
                    <button
                      onClick={handlePrevious}
                      disabled={currentQuestion === 1}
                      className="px-3 sm:px-4 py-2 border border-gray-300 rounded font-medium text-gray-700 hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed text-sm sm:text-base"
                    >
                      Previous
                    </button>
                    {currentQuestion === 20 ? (
                      <button
                        onClick={handleSubmitExam}
                        className="px-3 sm:px-4 py-2 bg-red-600 text-white rounded font-medium hover:bg-red-700 text-sm sm:text-base"
                      >
                        Submit Exam
                      </button>
                    ) : (
                      <button
                        onClick={handleNext}
                        className="px-3 sm:px-4 py-2 bg-gray-800 text-white rounded font-medium hover:bg-gray-900 text-sm sm:text-base"
                      >
                        Next
                      </button>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-3 sm:space-y-6">
            {/* Review and Submit */}
            <div className="bg-white rounded-lg shadow-sm p-3 sm:p-4">
              <div className="space-y-2 sm:space-y-3">
                <button 
                  onClick={() => setShowReview(true)}
                  className="w-full flex items-center justify-center space-x-2 px-3 sm:px-4 py-2 border border-gray-300 rounded font-medium text-gray-700 hover:bg-gray-50 text-sm sm:text-base"
                >
                  <Eye className="h-3 w-3 sm:h-4 sm:w-4" />
                  <span>Review All</span>
                </button>
                <button 
                  onClick={() => setShowCalculator(true)}
                  className="w-full flex items-center justify-center space-x-2 px-3 sm:px-4 py-2 border border-gray-300 rounded font-medium text-gray-700 hover:bg-gray-50 text-sm sm:text-base"
                >
                  <Calculator className="h-3 w-3 sm:h-4 sm:w-4" />
                  <span>Calculator</span>
                </button>
                <button 
                  onClick={handleSubmitExam}
                  className="w-full px-3 sm:px-4 py-2 bg-gray-800 text-white rounded font-medium hover:bg-gray-900 text-sm sm:text-base"
                >
                  Submit Exam
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Progress Bar */}
        <div className="mt-4 sm:mt-8">
          <div className="bg-white rounded-lg shadow-sm p-3 sm:p-4">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center text-xs sm:text-sm space-y-1 sm:space-y-0">
              <span className="font-medium">Progress: {answeredCount}/20 answered</span>
              <span className="text-blue-600">You can navigate between questions using the number buttons above</span>
            </div>
            <div className="mt-2 bg-gray-200 rounded-full h-2">
              <div 
                className="bg-blue-600 h-2 rounded-full transition-all"
                style={{ width: `${(answeredCount / 20) * 100}%` }}
              ></div>
            </div>
          </div>
        </div>
      </div>

      {/* Scientific Calculator Modal */}
      {showCalculator && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-2">
          <div className="bg-white rounded-lg shadow-xl w-full max-w-sm sm:w-96 max-h-[90vh] overflow-hidden">
            {/* Calculator Header */}
            <div className="text-white p-4 flex justify-between items-center" style={{backgroundColor: '#064D51'}}>
              <h3 className="text-lg font-semibold">Calculator</h3>
              <button
                onClick={() => setShowCalculator(false)}
                className="text-white hover:text-gray-300"
              >
                <X className="h-6 w-6" />
              </button>
            </div>

            {/* Calculator Display */}
            <div className="p-3 sm:p-4 bg-gray-100">
              <div className="bg-white p-2 sm:p-3 rounded border text-right text-lg sm:text-2xl font-mono min-h-[2.5rem] sm:min-h-[3rem] flex items-center justify-end">
                {calculatorDisplay}
              </div>
              {/* History */}
              {calculatorHistory.length > 0 && (
                <div className="mt-2 text-xs text-gray-600 max-h-16 sm:max-h-20 overflow-y-auto">
                  {calculatorHistory.slice(-3).map((item, index) => (
                    <div key={index} className="text-right">{item}</div>
                  ))}
                </div>
              )}
            </div>

            {/* Calculator Buttons */}
            <div className="p-3 sm:p-4 grid grid-cols-5 gap-1 sm:gap-2">
              {/* Scientific Functions */}
              <button onClick={() => handleCalculatorScientific('sin')} className="p-1.5 sm:p-2 bg-blue-100 text-blue-800 rounded hover:bg-blue-200 text-xs sm:text-sm">sin</button>
              <button onClick={() => handleCalculatorScientific('cos')} className="p-1.5 sm:p-2 bg-blue-100 text-blue-800 rounded hover:bg-blue-200 text-xs sm:text-sm">cos</button>
              <button onClick={() => handleCalculatorScientific('tan')} className="p-1.5 sm:p-2 bg-blue-100 text-blue-800 rounded hover:bg-blue-200 text-xs sm:text-sm">tan</button>
              <button onClick={() => handleCalculatorScientific('log')} className="p-1.5 sm:p-2 bg-blue-100 text-blue-800 rounded hover:bg-blue-200 text-xs sm:text-sm">log</button>
              <button onClick={() => handleCalculatorScientific('ln')} className="p-1.5 sm:p-2 bg-blue-100 text-blue-800 rounded hover:bg-blue-200 text-xs sm:text-sm">ln</button>
              
              <button onClick={() => handleCalculatorScientific('sqrt')} className="p-1.5 sm:p-2 bg-green-100 text-green-800 rounded hover:bg-green-200 text-xs sm:text-sm">√</button>
              <button onClick={() => handleCalculatorScientific('square')} className="p-1.5 sm:p-2 bg-green-100 text-green-800 rounded hover:bg-green-200 text-xs sm:text-sm">x²</button>
              <button onClick={() => handleCalculatorScientific('factorial')} className="p-1.5 sm:p-2 bg-green-100 text-green-800 rounded hover:bg-green-200 text-xs sm:text-sm">n!</button>
              <button onClick={() => handleCalculatorOperation('+')} className="p-1.5 sm:p-2 bg-orange-100 text-orange-800 rounded hover:bg-orange-200 text-xs sm:text-sm">+</button>
              <button onClick={() => handleCalculatorOperation('-')} className="p-1.5 sm:p-2 bg-orange-100 text-orange-800 rounded hover:bg-orange-200 text-xs sm:text-sm">-</button>

              {/* Numbers and Basic Operations */}
              <button onClick={() => handleCalculatorInput('7')} className="p-2 sm:p-3 bg-gray-100 text-gray-800 rounded hover:bg-gray-200 text-sm sm:text-base">7</button>
              <button onClick={() => handleCalculatorInput('8')} className="p-2 sm:p-3 bg-gray-100 text-gray-800 rounded hover:bg-gray-200 text-sm sm:text-base">8</button>
              <button onClick={() => handleCalculatorInput('9')} className="p-2 sm:p-3 bg-gray-100 text-gray-800 rounded hover:bg-gray-200 text-sm sm:text-base">9</button>
              <button onClick={() => handleCalculatorOperation('*')} className="p-1.5 sm:p-2 bg-orange-100 text-orange-800 rounded hover:bg-orange-200 text-xs sm:text-sm">×</button>
              <button onClick={() => handleCalculatorOperation('/')} className="p-1.5 sm:p-2 bg-orange-100 text-orange-800 rounded hover:bg-orange-200 text-xs sm:text-sm">÷</button>

              <button onClick={() => handleCalculatorInput('4')} className="p-2 sm:p-3 bg-gray-100 text-gray-800 rounded hover:bg-gray-200 text-sm sm:text-base">4</button>
              <button onClick={() => handleCalculatorInput('5')} className="p-2 sm:p-3 bg-gray-100 text-gray-800 rounded hover:bg-gray-200 text-sm sm:text-base">5</button>
              <button onClick={() => handleCalculatorInput('6')} className="p-2 sm:p-3 bg-gray-100 text-gray-800 rounded hover:bg-gray-200 text-sm sm:text-base">6</button>
              <button onClick={() => handleCalculatorInput('.')} className="p-2 sm:p-3 bg-gray-100 text-gray-800 rounded hover:bg-gray-200 text-sm sm:text-base">.</button>
              <button onClick={() => handleCalculatorEquals()} className="p-1.5 sm:p-2 bg-blue-500 text-white rounded hover:bg-blue-600 text-xs sm:text-sm">=</button>

              <button onClick={() => handleCalculatorInput('1')} className="p-2 sm:p-3 bg-gray-100 text-gray-800 rounded hover:bg-gray-200 text-sm sm:text-base">1</button>
              <button onClick={() => handleCalculatorInput('2')} className="p-2 sm:p-3 bg-gray-100 text-gray-800 rounded hover:bg-gray-200 text-sm sm:text-base">2</button>
              <button onClick={() => handleCalculatorInput('3')} className="p-2 sm:p-3 bg-gray-100 text-gray-800 rounded hover:bg-gray-200 text-sm sm:text-base">3</button>
              <button onClick={() => handleCalculatorInput('0')} className="p-2 sm:p-3 bg-gray-100 text-gray-800 rounded hover:bg-gray-200 col-span-2 text-sm sm:text-base">0</button>
              <button onClick={() => handleCalculatorClear()} className="p-1.5 sm:p-2 bg-red-500 text-white rounded hover:bg-red-600 text-xs sm:text-sm">C</button>
            </div>
          </div>
        </div>
      )}

      {/* Exam Review Modal */}
      {showReview && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-2">
          <div className="bg-white rounded-lg shadow-xl w-full max-w-4xl max-h-[90vh] overflow-hidden animate-in slide-in-from-bottom-4 duration-300">
            {/* Review Header */}
            <div className="text-white p-4 flex justify-between items-center" style={{backgroundColor: '#064D51'}}>
              <h3 className="text-lg font-semibold">Exam Review</h3>
              <button
                onClick={() => setShowReview(false)}
                className="text-white hover:text-gray-300"
              >
                <X className="h-6 w-6" />
              </button>
            </div>

            {/* Review Content */}
            <div className="p-3 sm:p-6 overflow-y-auto max-h-[calc(90vh-120px)]">
              {/* Summary Stats */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-2 sm:gap-4 mb-4 sm:mb-6">
                <div className="bg-green-50 border border-green-200 rounded-lg p-3 sm:p-4 text-center">
                  <div className="text-lg sm:text-2xl font-bold text-green-600">{answeredCount}</div>
                  <div className="text-xs sm:text-sm text-green-700">Answered</div>
                </div>
                <div className="bg-orange-50 border border-orange-200 rounded-lg p-3 sm:p-4 text-center">
                  <div className="text-lg sm:text-2xl font-bold text-orange-600">{flaggedCount}</div>
                  <div className="text-xs sm:text-sm text-orange-700">Flagged</div>
                </div>
                <div className="bg-gray-50 border border-gray-200 rounded-lg p-3 sm:p-4 text-center">
                  <div className="text-lg sm:text-2xl font-bold text-gray-600">{unansweredCount}</div>
                  <div className="text-xs sm:text-sm text-gray-700">Unanswered</div>
                </div>
                <div className="bg-blue-50 border border-blue-200 rounded-lg p-3 sm:p-4 text-center">
                  <div className="text-lg sm:text-2xl font-bold text-blue-600">{Math.round((answeredCount / 20) * 100)}%</div>
                  <div className="text-xs sm:text-sm text-blue-700">Progress</div>
                </div>
              </div>

              {/* Question Grid */}
              <div className="mb-4 sm:mb-6">
                <h4 className="text-base sm:text-lg font-semibold text-gray-900 mb-3 sm:mb-4">Question Overview</h4>
                <div className="grid grid-cols-5 md:grid-cols-10 gap-2 sm:gap-3">
                  {questionStates.map((question) => (
                    <button
                      key={question.id}
                      onClick={() => {
                        navigateToQuestion(question.id);
                        setShowReview(false);
                      }}
                      className={`w-10 h-10 sm:w-12 sm:h-12 text-xs sm:text-sm font-medium rounded border-2 transition-all duration-200 hover:scale-110 hover:shadow-lg flex items-center justify-center ${
                        question.id === currentQuestion
                          ? 'bg-gray-800 text-white border-gray-800'
                          : question.answered
                          ? 'bg-green-600 text-white border-green-600'
                          : question.flagged
                          ? 'bg-orange-500 text-white border-orange-500'
                          : 'bg-white text-gray-700 border-gray-300 hover:border-gray-400'
                      }`}
                    >
                      {question.id}
                    </button>
                  ))}
                </div>
              </div>

              {/* Question Details */}
              <div>
                <h4 className="text-base sm:text-lg font-semibold text-gray-900 mb-3 sm:mb-4">Question Details</h4>
                <div className="space-y-2 sm:space-y-3">
                  {questionStates.map((question) => (
                    <div
                      key={question.id}
                      className={`p-3 sm:p-4 rounded-lg border-2 transition-all duration-200 hover:shadow-md cursor-pointer ${
                        question.id === currentQuestion
                          ? 'border-gray-800 bg-gray-50'
                          : question.answered
                          ? 'border-green-600 bg-green-50'
                          : question.flagged
                          ? 'border-orange-500 bg-orange-50'
                          : 'border-gray-300 bg-white'
                      }`}
                      onClick={() => {
                        navigateToQuestion(question.id);
                        setShowReview(false);
                      }}
                    >
                      <div className="flex items-center justify-between">
                        <div className="flex items-center space-x-2 sm:space-x-3">
                          <span className={`px-2 py-1 rounded text-xs font-medium ${
                            question.id === currentQuestion
                              ? 'bg-gray-800 text-white'
                              : question.answered
                              ? 'bg-green-600 text-white'
                              : question.flagged
                              ? 'bg-orange-500 text-white'
                              : 'bg-gray-300 text-gray-700'
                          }`}>
                            Q{question.id}
                          </span>
                          <span className="text-xs sm:text-sm text-gray-600">
                            {question.answered ? 'Answered' : question.flagged ? 'Flagged' : 'Not answered'}
                          </span>
                        </div>
                        <div className="flex items-center space-x-1 sm:space-x-2">
                          {question.answered && (
                            <div className="w-2 h-2 sm:w-3 sm:h-3 bg-green-600 rounded-full"></div>
                          )}
                          {question.flagged && (
                            <div className="w-2 h-2 sm:w-3 sm:h-3 bg-orange-500 rounded-full"></div>
                          )}
                          {!question.answered && !question.flagged && (
                            <div className="w-2 h-2 sm:w-3 sm:h-3 bg-gray-300 rounded-full"></div>
                          )}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Review Footer */}
            <div className="border-t p-3 sm:p-4 bg-gray-50">
              <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center space-y-2 sm:space-y-0">
                <div className="text-xs sm:text-sm text-gray-600">
                  Click on any question to navigate directly to it
                </div>
                <button
                  onClick={() => setShowReview(false)}
                  className="px-3 sm:px-4 py-2 bg-gray-800 text-white rounded font-medium hover:bg-gray-900 text-sm sm:text-base"
                >
                  Close Review
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ExamPage;