import React, { useState, useEffect } from 'react';
import { Car, Droplets, UploadCloud, CheckCircle, AlertCircle, FileText } from 'lucide-react';

export default function CarWashApplication() {
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    // Personal Info
    fullName: '', nickname: '', dob: '', age: '', nationality: '', address: '', phone: '', email: '', militaryStatus: '',
    // Position
    position: '', expectedStartDate: '', expectedSalary: '',
    // Skills
    whyInterested: '', relevantSkills: '', canDrive: '', driveVehicleType: '', hasLicense: '',
    // Experience 1
    exp1Company: '', exp1Position: '', exp1Duration: '', exp1Responsibilities: '',
    // Experience 2
    exp2Company: '', exp2Position: '', exp2Duration: '', exp2Responsibilities: '',
    // Education
    educationLevel: '', schoolName: '', gradYear: '',
    // References
    ref1Name: '', ref1Position: '', ref1Phone: '', ref1Relationship: '',
    ref2Name: '', ref2Position: '', ref2Phone: '', ref2Relationship: '',
    // Declaration
    agreementAccepted: false, signature: '', signDate: new Date().toISOString().split('T')[0]
  });

  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.agreementAccepted) {
      alert('กรุณากดยอมรับเงื่อนไขการสมัครงานก่อนกดยืนยัน');
      return;
    }
    // In a real app, you would send formData to a backend server here
    console.log('Form Data Submitted:', formData);
    setIsSubmitted(true);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  if (isSubmitted) {
    return (
      <div className="min-h-screen bg-gray-50 flex flex-col items-center justify-center p-4">
        <div className="bg-white p-8 rounded-2xl shadow-lg max-w-md w-full text-center">
          <CheckCircle className="w-20 h-20 text-green-500 mx-auto mb-6" />
          <h2 className="text-2xl font-bold text-gray-800 mb-2">ส่งใบสมัครสำเร็จ!</h2>
          <p className="text-gray-600 mb-6">
            ข้อมูลการสมัครงานของคุณถูกส่งเรียบร้อยแล้ว ทางร้านจะทำการพิจารณาและติดต่อกลับไปโดยเร็วที่สุด
          </p>
          <button 
            onClick={() => window.location.reload()}
            className="w-full bg-blue-600 text-white font-medium py-3 rounded-lg hover:bg-blue-700 transition-colors"
          >
            กลับสู่หน้าหลัก
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-blue-50 py-8 px-4 sm:px-6 lg:px-8 font-sans">
      <div className="max-w-4xl mx-auto">
        
        {/* Header Section */}
        <div className="bg-gradient-to-r from-blue-600 to-cyan-500 rounded-t-2xl p-8 text-white text-center shadow-lg">
          <div className="flex justify-center items-center gap-3 mb-4">
            <div className="bg-white p-3 rounded-full text-blue-600">
              <Car size={32} />
            </div>
            <Droplets size={32} className="text-cyan-200" />
          </div>
          <h1 className="text-3xl sm:text-4xl font-bold mb-2">ใบสมัครงาน</h1>
          <p className="text-blue-100 text-lg">ร้านล้างรถด่วน (Express Car Wash)</p>
          <p className="mt-4 text-sm text-blue-50 opacity-90 border-t border-blue-400/30 pt-4 inline-block">
            กรุณากรอกข้อมูลให้ครบถ้วนและเป็นความจริง เพื่อประโยชน์ในการพิจารณารับเข้าทำงาน
          </p>
        </div>

        {/* Form Section */}
        <form onSubmit={handleSubmit} className="bg-white shadow-xl rounded-b-2xl p-6 sm:p-10 space-y-10">
          
          {/* 1. ข้อมูลส่วนตัว */}
          <section>
            <h3 className="text-xl font-bold text-gray-800 border-b-2 border-blue-500 pb-2 mb-6 flex items-center gap-2">
              <span className="bg-blue-100 text-blue-600 w-8 h-8 rounded-full flex items-center justify-center text-sm">1</span>
              ข้อมูลส่วนตัว (Personal Information)
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div className="sm:col-span-2">
                <label className="block text-sm font-medium text-gray-700 mb-1">ชื่อ-นามสกุล (Name-Surname) *</label>
                <input type="text" name="fullName" required value={formData.fullName} onChange={handleInputChange} className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all" placeholder="นาย/นาง/นางสาว..." />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">ชื่อเล่น (Nickname) *</label>
                <input type="text" name="nickname" required value={formData.nickname} onChange={handleInputChange} className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none" />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">สัญชาติ (Nationality) *</label>
                <input type="text" name="nationality" required value={formData.nationality} onChange={handleInputChange} className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none" placeholder="เช่น ไทย" />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">วัน/เดือน/ปีเกิด (Date of Birth) *</label>
                <input type="date" name="dob" required value={formData.dob} onChange={handleInputChange} className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none" />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">อายุ (Age) *</label>
                <div className="relative">
                  <input type="number" name="age" required min="15" max="80" value={formData.age} onChange={handleInputChange} className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none" />
                  <span className="absolute right-4 top-3 text-gray-500">ปี</span>
                </div>
              </div>
              <div className="sm:col-span-2">
                <label className="block text-sm font-medium text-gray-700 mb-1">ที่อยู่ปัจจุบัน (Current Address) *</label>
                <textarea name="address" required rows="3" value={formData.address} onChange={handleInputChange} className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none resize-none"></textarea>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">เบอร์โทรศัพท์ (Phone Number) *</label>
                <input type="tel" name="phone" required value={formData.phone} onChange={handleInputChange} className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none" placeholder="08X-XXX-XXXX" />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">อีเมล (Email) (หากมี)</label>
                <input type="email" name="email" value={formData.email} onChange={handleInputChange} className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none" />
              </div>
              <div className="sm:col-span-2 bg-gray-50 p-4 rounded-lg border border-gray-200">
                <label className="block text-sm font-medium text-gray-800 mb-3">สถานภาพทางทหาร (Military Status) - สำหรับผู้ชาย</label>
                <div className="flex flex-wrap gap-6">
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input type="radio" name="militaryStatus" value="ผ่านแล้ว" onChange={handleInputChange} className="w-5 h-5 text-blue-600 focus:ring-blue-500" />
                    <span>ผ่านการเกณฑ์แล้ว / รด.</span>
                  </label>
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input type="radio" name="militaryStatus" value="ยังไม่ผ่าน" onChange={handleInputChange} className="w-5 h-5 text-blue-600 focus:ring-blue-500" />
                    <span>ยังไม่ผ่านการเกณฑ์</span>
                  </label>
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input type="radio" name="militaryStatus" value="ได้รับการยกเว้น/หญิง" onChange={handleInputChange} className="w-5 h-5 text-blue-600 focus:ring-blue-500" />
                    <span>ได้รับการยกเว้น / เพศหญิง</span>
                  </label>
                </div>
              </div>
            </div>
          </section>

          {/* 2. ตำแหน่งที่สมัคร */}
          <section>
            <h3 className="text-xl font-bold text-gray-800 border-b-2 border-blue-500 pb-2 mb-6 flex items-center gap-2">
              <span className="bg-blue-100 text-blue-600 w-8 h-8 rounded-full flex items-center justify-center text-sm">2</span>
              ตำแหน่งที่สมัคร (Position Applied For)
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div className="sm:col-span-2">
                <label className="block text-sm font-medium text-gray-700 mb-1">ตำแหน่งงานที่สมัคร (Position) *</label>
                <select name="position" required value={formData.position} onChange={handleInputChange} className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none bg-white">
                  <option value="">-- เลือกตำแหน่ง --</option>
                  <option value="พนักงานล้างรถ">พนักงานล้างรถทั่วไป (ดูดฝุ่น ล้าง เช็ด)</option>
                  <option value="ช่างขัดเคลือบสี">ช่างขัดเคลือบสี / ดีเทลลิ่ง (Detailing)</option>
                  <option value="พนักงานต้อนรับ">พนักงานต้อนรับ / แคชเชียร์</option>
                  <option value="ผู้จัดการร้าน">หัวหน้างาน / ผู้จัดการสาขา</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">วันที่คาดว่าจะเริ่มงานได้ (Expected Start Date) *</label>
                <input type="date" name="expectedStartDate" required value={formData.expectedStartDate} onChange={handleInputChange} className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none" />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">เงินเดือนที่คาดหวัง (Expected Salary)</label>
                <div className="relative">
                  <input type="number" name="expectedSalary" value={formData.expectedSalary} onChange={handleInputChange} className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none" placeholder="ระบุตัวเลข" />
                  <span className="absolute right-4 top-3 text-gray-500">บาท/เดือน</span>
                </div>
              </div>
            </div>
          </section>

          {/* 3. ความสนใจและทักษะ */}
          <section>
            <h3 className="text-xl font-bold text-gray-800 border-b-2 border-blue-500 pb-2 mb-6 flex items-center gap-2">
              <span className="bg-blue-100 text-blue-600 w-8 h-8 rounded-full flex items-center justify-center text-sm">3</span>
              ความสนใจและทักษะ (Interest and Skills)
            </h3>
            <div className="space-y-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">ทำไมคุณถึงสนใจงานล้างรถ/ดูแลรักษารถยนต์? *</label>
                <textarea name="whyInterested" required rows="2" value={formData.whyInterested} onChange={handleInputChange} className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none resize-none"></textarea>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">คุณมีทักษะอะไรที่เกี่ยวข้องกับงานนี้? *</label>
                <p className="text-xs text-gray-500 mb-2">(เช่น การใช้เครื่องมือล้างรถ, การขัดเคลือบ, การดูดฝุ่น, การใช้อุปกรณ์ทำความสะอาด, ความเข้าใจเรื่องสารเคมีล้างรถ)</p>
                <textarea name="relevantSkills" required rows="3" value={formData.relevantSkills} onChange={handleInputChange} className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none resize-none"></textarea>
              </div>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 bg-gray-50 p-4 rounded-lg border border-gray-200">
                <div>
                  <label className="block text-sm font-medium text-gray-800 mb-3">คุณมีความสามารถในการขับรถหรือไม่? *</label>
                  <div className="flex gap-6 mb-3">
                    <label className="flex items-center gap-2 cursor-pointer">
                      <input type="radio" name="canDrive" value="มี" required onChange={handleInputChange} className="w-5 h-5 text-blue-600 focus:ring-blue-500" />
                      <span>ขับได้</span>
                    </label>
                    <label className="flex items-center gap-2 cursor-pointer">
                      <input type="radio" name="canDrive" value="ไม่มี" required onChange={handleInputChange} className="w-5 h-5 text-blue-600 focus:ring-blue-500" />
                      <span>ขับไม่ได้</span>
                    </label>
                  </div>
                  {formData.canDrive === 'มี' && (
                    <input type="text" name="driveVehicleType" value={formData.driveVehicleType} onChange={handleInputChange} placeholder="ระบุประเภทรถ (เช่น รถยนต์เกียร์ออโต้/ธรรมดา, รถจักรยานยนต์)" className="w-full p-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 text-sm mt-2" />
                  )}
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-800 mb-3">คุณมีใบอนุญาตขับขี่หรือไม่? *</label>
                  <div className="flex gap-6">
                    <label className="flex items-center gap-2 cursor-pointer">
                      <input type="radio" name="hasLicense" value="มี" required onChange={handleInputChange} className="w-5 h-5 text-blue-600 focus:ring-blue-500" />
                      <span>มี</span>
                    </label>
                    <label className="flex items-center gap-2 cursor-pointer">
                      <input type="radio" name="hasLicense" value="ไม่มี" required onChange={handleInputChange} className="w-5 h-5 text-blue-600 focus:ring-blue-500" />
                      <span>ไม่มี</span>
                    </label>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* 4. ประสบการณ์การทำงาน */}
          <section>
            <h3 className="text-xl font-bold text-gray-800 border-b-2 border-blue-500 pb-2 mb-6 flex items-center gap-2">
              <span className="bg-blue-100 text-blue-600 w-8 h-8 rounded-full flex items-center justify-center text-sm">4</span>
              ประสบการณ์การทำงาน (Work Experience)
            </h3>
            <p className="text-sm text-gray-600 mb-4">(จัดเรียงจากปัจจุบันไปอดีต หากไม่มีประสบการณ์ให้เว้นว่างไว้)</p>
            
            <div className="space-y-6">
              {/* Job 1 */}
              <div className="bg-blue-50/50 p-5 rounded-xl border border-blue-100 relative">
                <span className="absolute -left-3 -top-3 bg-blue-500 text-white w-6 h-6 flex items-center justify-center rounded-full text-sm font-bold shadow">1</span>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="sm:col-span-2">
                    <label className="block text-sm font-medium text-gray-700 mb-1">ชื่อบริษัท/ร้าน (Company Name)</label>
                    <input type="text" name="exp1Company" value={formData.exp1Company} onChange={handleInputChange} className="w-full p-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">ตำแหน่งงาน (Position)</label>
                    <input type="text" name="exp1Position" value={formData.exp1Position} onChange={handleInputChange} className="w-full p-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">ระยะเวลา (Duration) เช่น 2564-2565</label>
                    <input type="text" name="exp1Duration" value={formData.exp1Duration} onChange={handleInputChange} className="w-full p-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none" />
                  </div>
                  <div className="sm:col-span-2">
                    <label className="block text-sm font-medium text-gray-700 mb-1">รายละเอียดหน้าที่ความรับผิดชอบ</label>
                    <textarea name="exp1Responsibilities" rows="2" value={formData.exp1Responsibilities} onChange={handleInputChange} className="w-full p-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none resize-none"></textarea>
                  </div>
                </div>
              </div>

              {/* Job 2 */}
              <div className="bg-blue-50/50 p-5 rounded-xl border border-blue-100 relative">
                 <span className="absolute -left-3 -top-3 bg-blue-400 text-white w-6 h-6 flex items-center justify-center rounded-full text-sm font-bold shadow">2</span>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="sm:col-span-2">
                    <label className="block text-sm font-medium text-gray-700 mb-1">ชื่อบริษัท/ร้าน (Company Name)</label>
                    <input type="text" name="exp2Company" value={formData.exp2Company} onChange={handleInputChange} className="w-full p-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">ตำแหน่งงาน (Position)</label>
                    <input type="text" name="exp2Position" value={formData.exp2Position} onChange={handleInputChange} className="w-full p-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">ระยะเวลา (Duration)</label>
                    <input type="text" name="exp2Duration" value={formData.exp2Duration} onChange={handleInputChange} className="w-full p-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none" />
                  </div>
                  <div className="sm:col-span-2">
                    <label className="block text-sm font-medium text-gray-700 mb-1">รายละเอียดหน้าที่ความรับผิดชอบ</label>
                    <textarea name="exp2Responsibilities" rows="2" value={formData.exp2Responsibilities} onChange={handleInputChange} className="w-full p-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none resize-none"></textarea>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* 5. ประวัติการศึกษา */}
          <section>
             <h3 className="text-xl font-bold text-gray-800 border-b-2 border-blue-500 pb-2 mb-6 flex items-center gap-2">
              <span className="bg-blue-100 text-blue-600 w-8 h-8 rounded-full flex items-center justify-center text-sm">5</span>
              ประวัติการศึกษา (Education)
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">ระดับ/วุฒิการศึกษา *</label>
                <select name="educationLevel" required value={formData.educationLevel} onChange={handleInputChange} className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none bg-white">
                  <option value="">-- เลือกระดับ --</option>
                  <option value="ต่ำกว่า ม.3">ต่ำกว่า ม.3</option>
                  <option value="ม.3 / ม.6">ม.3 / ม.6</option>
                  <option value="ปวช. / ปวส.">ปวช. / ปวส.</option>
                  <option value="ปริญญาตรีขึ้นไป">ปริญญาตรีขึ้นไป</option>
                </select>
              </div>
              <div className="sm:col-span-2">
                <label className="block text-sm font-medium text-gray-700 mb-1">ชื่อสถานศึกษา (School/University) *</label>
                <input type="text" name="schoolName" required value={formData.schoolName} onChange={handleInputChange} className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none" />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">ปีที่สำเร็จการศึกษา *</label>
                <input type="text" name="gradYear" required value={formData.gradYear} onChange={handleInputChange} placeholder="พ.ศ." className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none" />
              </div>
            </div>
          </section>

          {/* 6. การอ้างอิง */}
          <section>
             <h3 className="text-xl font-bold text-gray-800 border-b-2 border-blue-500 pb-2 mb-6 flex items-center gap-2">
              <span className="bg-blue-100 text-blue-600 w-8 h-8 rounded-full flex items-center justify-center text-sm">6</span>
              บุคคลอ้างอิง (References)
            </h3>
            <p className="text-sm text-gray-600 mb-4">(บุคคลที่สามารถให้ข้อมูลเกี่ยวกับการทำงานได้ เช่น หัวหน้างานเก่า, ครูอาจารย์ - ไม่ใช่ญาติพี่น้อง)</p>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div className="border border-gray-200 p-4 rounded-lg">
                <h4 className="font-semibold text-gray-700 mb-3 border-b pb-2">บุคคลอ้างอิงคนที่ 1</h4>
                <div className="space-y-3">
                  <input type="text" name="ref1Name" value={formData.ref1Name} onChange={handleInputChange} placeholder="ชื่อ-นามสกุล" className="w-full p-2 border border-gray-300 rounded-md text-sm" />
                  <input type="text" name="ref1Position" value={formData.ref1Position} onChange={handleInputChange} placeholder="ตำแหน่ง" className="w-full p-2 border border-gray-300 rounded-md text-sm" />
                  <input type="tel" name="ref1Phone" value={formData.ref1Phone} onChange={handleInputChange} placeholder="เบอร์โทรศัพท์" className="w-full p-2 border border-gray-300 rounded-md text-sm" />
                  <input type="text" name="ref1Relationship" value={formData.ref1Relationship} onChange={handleInputChange} placeholder="ความสัมพันธ์ (เช่น หัวหน้าเก่า)" className="w-full p-2 border border-gray-300 rounded-md text-sm" />
                </div>
              </div>
              <div className="border border-gray-200 p-4 rounded-lg">
                <h4 className="font-semibold text-gray-700 mb-3 border-b pb-2">บุคคลอ้างอิงคนที่ 2</h4>
                <div className="space-y-3">
                  <input type="text" name="ref2Name" value={formData.ref2Name} onChange={handleInputChange} placeholder="ชื่อ-นามสกุล" className="w-full p-2 border border-gray-300 rounded-md text-sm" />
                  <input type="text" name="ref2Position" value={formData.ref2Position} onChange={handleInputChange} placeholder="ตำแหน่ง" className="w-full p-2 border border-gray-300 rounded-md text-sm" />
                  <input type="tel" name="ref2Phone" value={formData.ref2Phone} onChange={handleInputChange} placeholder="เบอร์โทรศัพท์" className="w-full p-2 border border-gray-300 rounded-md text-sm" />
                  <input type="text" name="ref2Relationship" value={formData.ref2Relationship} onChange={handleInputChange} placeholder="ความสัมพันธ์" className="w-full p-2 border border-gray-300 rounded-md text-sm" />
                </div>
              </div>
            </div>
          </section>

          {/* 7. เอกสารประกอบการสมัคร */}
          <section>
             <h3 className="text-xl font-bold text-gray-800 border-b-2 border-blue-500 pb-2 mb-6 flex items-center gap-2">
              <span className="bg-blue-100 text-blue-600 w-8 h-8 rounded-full flex items-center justify-center text-sm">7</span>
              เอกสารแนบ (Application Documents)
            </h3>
            <div className="bg-yellow-50 border-l-4 border-yellow-400 p-4 mb-6 text-sm text-yellow-800 flex gap-3">
               <AlertCircle className="shrink-0 mt-0.5" size={18} />
               <p>กรุณาถ่ายรูปหรือสแกนเอกสารของคุณเพื่ออัปโหลดแนบมากับใบสมัคร (รองรับไฟล์รูปภาพ JPG, PNG หรือ PDF)</p>
            </div>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {[
                { id: 'docPhoto', label: 'รูปถ่ายหน้าตรง' },
                { id: 'docId', label: 'สำเนาบัตรประชาชน *', required: true },
                { id: 'docCert', label: 'ใบผ่านงาน (ถ้ามี)' },
                { id: 'docLicense', label: 'ใบขับขี่ (ถ้าต้องขับรถ)' },
              ].map((doc) => (
                <div key={doc.id} className="border border-dashed border-gray-300 rounded-lg p-4 hover:bg-gray-50 transition flex flex-col items-center justify-center text-center relative overflow-hidden group">
                  <input type="file" id={doc.id} name={doc.id} required={doc.required} accept="image/*,.pdf" className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10" />
                  <UploadCloud className="text-gray-400 mb-2 group-hover:text-blue-500 transition" size={28} />
                  <span className="text-sm font-medium text-gray-700">{doc.label}</span>
                  <span className="text-xs text-blue-500 mt-1 opacity-0 group-hover:opacity-100 transition">คลิกเพื่ออัปโหลดไฟล์</span>
                </div>
              ))}
            </div>
          </section>

          {/* 8. การรับรองและลายมือชื่อ */}
          <section className="bg-gray-100 p-6 rounded-xl border border-gray-200 mt-8">
            <h3 className="text-lg font-bold text-gray-800 mb-4 flex items-center gap-2">
              <FileText className="text-blue-600" /> การรับรองข้อมูล (Declaration)
            </h3>
            <p className="text-sm text-gray-700 mb-6 leading-relaxed text-justify">
              "ข้าพเจ้าขอรับรองว่าข้อความที่กรอกในใบสมัครงานนี้ รวมถึงเอกสารประกอบการสมัครทั้งหมด เป็นความจริงทุกประการ 
              หากทางร้านตรวจสอบพบภายหลังว่าข้อมูลหรือเอกสารใดๆ เป็นเท็จ ข้าพเจ้ายินยอมให้ทางร้านมีสิทธิ์พิจารณาบอกเลิกสัญญาจ้างได้ทันทีโดยไม่มีข้อโต้แย้ง หรือเรียกร้องค่าชดเชยใดๆ ทั้งสิ้น"
            </p>
            
            <label className="flex items-start gap-3 cursor-pointer mb-6 bg-white p-4 rounded-lg shadow-sm border border-gray-200">
              <input 
                type="checkbox" 
                name="agreementAccepted" 
                checked={formData.agreementAccepted} 
                onChange={handleInputChange} 
                className="w-5 h-5 mt-0.5 text-blue-600 rounded focus:ring-blue-500 cursor-pointer" 
              />
              <span className="text-sm font-bold text-blue-900">ข้าพเจ้าได้อ่านและยอมรับเงื่อนไขข้างต้นทุกประการ *</span>
            </label>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 bg-white p-5 rounded-lg border border-gray-200">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">พิมพ์ชื่อ-นามสกุล แทนลายมือชื่อ *</label>
                <input type="text" name="signature" required value={formData.signature} onChange={handleInputChange} placeholder="ลงชื่อผู้สมัคร" className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none" />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">วันที่ (Date)</label>
                <input type="date" name="signDate" required value={formData.signDate} onChange={handleInputChange} className="w-full p-3 border border-gray-300 rounded-lg bg-gray-50 outline-none" readOnly />
              </div>
            </div>
          </section>

          {/* Submit Button */}
          <div className="pt-6 border-t border-gray-200">
            <button 
              type="submit" 
              className={`w-full text-lg font-bold py-4 rounded-xl shadow-lg transition-all transform active:scale-95 flex justify-center items-center gap-2
                ${formData.agreementAccepted 
                  ? 'bg-blue-600 hover:bg-blue-700 text-white hover:shadow-xl' 
                  : 'bg-gray-300 text-gray-500 cursor-not-allowed'}`}
            >
              <CheckCircle size={24} />
              ส่งใบสมัครงาน (Submit Application)
            </button>
            <p className="text-center text-xs text-gray-500 mt-4">
              ข้อมูลของคุณจะถูกเก็บเป็นความลับและใช้เพื่อการพิจารณาจ้างงานเท่านั้น
            </p>
          </div>

        </form>
      </div>
    </div>
  );
}