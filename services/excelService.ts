import * as XLSX from 'xlsx';
import { AcademicPlan, DidacticUnit, EMPTY_PLAN } from '../types';

const generateId = () => Math.random().toString(36).substr(2, 9);

export const exportPlanToExcel = (plan: AcademicPlan) => {
  // We will build a single array of arrays (AoA) representing the visual layout
  // Column width approximation: A=20, B=20, C=20, D=20, E=20, F=20 (6 columns grid)
  
  const rows: any[][] = [];
  const merges: XLSX.Range[] = [];
  
  // Helper to add row
  const addRow = (row: any[]) => rows.push(row);
  const currentRow = () => rows.length - 1;

  // --- HEADER ---
  // Row 0: UNIVERSIDAD
  addRow(["UNIVERSIDAD MAYOR DE SAN SIMÓN", "", "", "", "", ""]); 
  merges.push({ s: {r: rows.length-1, c:0}, e: {r: rows.length-1, c:5} }); // Merge A-F
  
  // Row 1: FACULTAD
  addRow(["Facultad de Arquitectura y Ciencias del Hábitat", "", "", "", "", ""]);
  merges.push({ s: {r: rows.length-1, c:0}, e: {r: rows.length-1, c:5} });
  
  // Row 2: PLAN GLOBAL TITLE
  addRow(["PLAN GLOBAL", "", "", "", "", ""]);
  merges.push({ s: {r: rows.length-1, c:0}, e: {r: rows.length-1, c:5} });

  // Row 3: Gestion
  addRow([`Gestión ${new Date().getFullYear()}`, "", "", "", "", ""]);
  merges.push({ s: {r: rows.length-1, c:0}, e: {r: rows.length-1, c:5} });
  
  addRow([]); // Empty spacing

  // --- I. IDENTIFICACION ---
  addRow(["I. IDENTIFICACIÓN.", "", "", "", "", ""]);
  merges.push({ s: {r: rows.length-1, c:0}, e: {r: rows.length-1, c:5} });
  
  // Carrera
  addRow(["CARRERA:", plan.career, "", "", "", ""]);
  merges.push({ s: {r: rows.length-1, c:1}, e: {r: rows.length-1, c:5} });
  
  // Asignatura / Grupo
  addRow(["ASIGNATURA:", plan.subject, "", "GRUPO:", plan.group, ""]);
  merges.push({ s: {r: rows.length-1, c:1}, e: {r: rows.length-1, c:2} }); // Subject spans 2 cols
  merges.push({ s: {r: rows.length-1, c:4}, e: {r: rows.length-1, c:5} }); // Group spans 2 cols

  // Sigla / Cod / Nivel
  addRow(["SIGLA:", plan.sigla, "COD (SIS):", plan.sisCode, "NIVEL:", plan.level]);
  
  // Pre-requisitos
  addRow(["PRE-REQUISITOS:", plan.prerequisites, "", "", "", ""]);
  merges.push({ s: {r: rows.length-1, c:1}, e: {r: rows.length-1, c:5} });
  
  // Coordination Header
  addRow(["ÁREA DE COORDINACIÓN CURRICULAR", "", "DIA", "HORARIO", "AULA", ""]);
  merges.push({ s: {r: rows.length-1, c:0}, e: {r: rows.length-1, c:1} });
  
  // Coordination Body - Handle up to 3 distinct rows
  const schedule = plan.scheduleRows && plan.scheduleRows.length > 0 ? plan.scheduleRows : [{day:'', time:'', classroom:''}];
  
  // Row 1 (Always exists in loop logic, at least empty)
  addRow(["VERTICAL", "HORIZONTAL", schedule[0].day, schedule[0].time, schedule[0].classroom, ""]);
  
  // We need to determine how many rows to create for the schedule section (max of 1 or schedule length)
  const rowsToAdd = schedule.length > 1 ? schedule.length : 1;
  const startRowCoord = rows.length - 1; // The row index of "VERTICAL..."
  
  // Add remaining rows if any
  for(let i=1; i<rowsToAdd; i++) {
      addRow(["", "", schedule[i].day, schedule[i].time, schedule[i].classroom, ""]);
  }
  
  const endRowCoord = rows.length - 1;
  
  // Merge "VERTICAL" and "HORIZONTAL" down across the schedule rows
  merges.push({ s: {r: startRowCoord, c:0}, e: {r: endRowCoord, c:0} }); // Merge VERTICAL Col
  merges.push({ s: {r: startRowCoord, c:1}, e: {r: endRowCoord, c:1} }); // Merge HORIZONTAL Col
  
  // Carga Horaria Header
  addRow(["CARGA HORARIA", "SEMANA", "MES", "AÑO", "", ""]);
  merges.push({ s: {r: rows.length-1, c:3}, e: {r: rows.length-1, c:5} }); // Merge rest

  // Carga Horaria Values
  addRow(["", plan.hoursPerWeek, plan.hoursPerMonth, plan.hoursPerYear, "", ""]);
  
  // Academic Credits (Added below workload)
  addRow(["CRÉDITOS ACADÉMICOS:", plan.academicCredits, "", "", "", ""]);
  merges.push({ s: {r: rows.length-1, c:1}, e: {r: rows.length-1, c:5} });
  
  // Teacher Info
  addRow(["DOCENTE:", plan.teacherName, "", "", "", ""]);
  merges.push({ s: {r: rows.length-1, c:1}, e: {r: rows.length-1, c:5} });
  
  addRow(["DIRECCIÓN:", plan.address, "", "", "", ""]);
  merges.push({ s: {r: rows.length-1, c:1}, e: {r: rows.length-1, c:5} });
  
  addRow(["TELÉFONO:", plan.phone, "CELULAR:", plan.cellphone, "EMAIL:", plan.email]);

  addRow([]);

  // --- STANDARD SECTIONS ---
  const addTextSection = (title: string, content: string) => {
      addRow([title, "", "", "", "", ""]);
      merges.push({ s: {r: rows.length-1, c:0}, e: {r: rows.length-1, c:5} });
      
      // Simple text wrapping simulation by putting content in next row merged
      addRow([content || "Sin contenido", "", "", "", "", ""]);
      merges.push({ s: {r: rows.length-1, c:0}, e: {r: rows.length-1, c:5} });
      addRow([]);
  };

  addTextSection("II. Justificación General", plan.justification);
  addTextSection("III. Propósitos Generales", plan.purposes);
  addTextSection("IV. Objetivos Generales", plan.generalObjectives);

  // --- V. UNITS ---
  addRow(["V. Desarrollo de Unidades Didácticas", "", "", "", "", ""]);
  merges.push({ s: {r: rows.length-1, c:0}, e: {r: rows.length-1, c:5} });
  addRow([]);

  plan.units.forEach((unit, idx) => {
      // Unit Header
      addRow([`UNIDAD ${idx+1}: ${unit.name}`, "", "", "", "", ""]);
      merges.push({ s: {r: rows.length-1, c:0}, e: {r: rows.length-1, c:5} });
      
      addRow([`DURACIÓN: ${unit.duration}`, "", "", "", "", ""]);
      merges.push({ s: {r: rows.length-1, c:0}, e: {r: rows.length-1, c:5} });
      
      // Objective
      addRow(["OBJETIVOS DE LA UNIDAD:", "", "", "", "", ""]);
      merges.push({ s: {r: rows.length-1, c:0}, e: {r: rows.length-1, c:5} });
      addRow([unit.objective, "", "", "", "", ""]);
      merges.push({ s: {r: rows.length-1, c:0}, e: {r: rows.length-1, c:5} });
      
      // Content
      addRow(["CONTENIDO:", "", "", "", "", ""]);
      merges.push({ s: {r: rows.length-1, c:0}, e: {r: rows.length-1, c:5} });
      addRow([unit.content, "", "", "", "", ""]);
      merges.push({ s: {r: rows.length-1, c:0}, e: {r: rows.length-1, c:5} });
      
      // Activities (Convert Array to String for Excel)
      const supervisedText = unit.activities?.filter(a => a.type === 'Supervisada').map(a => `- ${a.description}`).join('\n') || '';
      const autonomousText = unit.activities?.filter(a => a.type === 'Autónoma').map(a => `- ${a.description} (${a.hours}h)`).join('\n') || '';

      addRow(["ACTIVIDADES DE APRENDIZAJE:", "", "", "", "", ""]);
      merges.push({ s: {r: rows.length-1, c:0}, e: {r: rows.length-1, c:5} });
      
      addRow(["Supervisadas:", "", "", "", "", ""]);
      merges.push({ s: {r: rows.length-1, c:0}, e: {r: rows.length-1, c:5} });
      addRow([supervisedText, "", "", "", "", ""]);
      merges.push({ s: {r: rows.length-1, c:0}, e: {r: rows.length-1, c:5} });

      addRow(["Autónomas:", "", "", "", "", ""]);
      merges.push({ s: {r: rows.length-1, c:0}, e: {r: rows.length-1, c:5} });
      addRow([autonomousText, "", "", "", "", ""]);
      merges.push({ s: {r: rows.length-1, c:0}, e: {r: rows.length-1, c:5} });

      // Methodology & Eval
      addRow(["METODOLOGÍA:", "", "", "", "", ""]);
      merges.push({ s: {r: rows.length-1, c:0}, e: {r: rows.length-1, c:5} });
      addRow([unit.methodology, "", "", "", "", ""]);
      merges.push({ s: {r: rows.length-1, c:0}, e: {r: rows.length-1, c:5} });

      addRow(["EVALUACIÓN:", "", "", "", "", ""]);
      merges.push({ s: {r: rows.length-1, c:0}, e: {r: rows.length-1, c:5} });
      addRow([unit.evaluation, "", "", "", "", ""]);
      merges.push({ s: {r: rows.length-1, c:0}, e: {r: rows.length-1, c:5} });

      addRow(["BIBLIOGRAFÍA:", "", "", "", "", ""]);
      merges.push({ s: {r: rows.length-1, c:0}, e: {r: rows.length-1, c:5} });
      const bibText = Array.isArray(unit.bibliography) ? unit.bibliography.map(b => b.text).join('\n') : (unit.bibliography || '');
      addRow([bibText, "", "", "", "", ""]);
      merges.push({ s: {r: rows.length-1, c:0}, e: {r: rows.length-1, c:5} });
      
      addRow([]); // Spacer
  });

  addTextSection("VI. Evaluación General", plan.evaluationSystem);
  addTextSection("VII. Cronograma Académico", plan.schedule);
  addTextSection("VIII. Disposiciones Generales", plan.generalDispositions);
  
  const generalBibText = Array.isArray(plan.generalBibliography) ? plan.generalBibliography.map(b => b.text).join('\n') : (plan.generalBibliography || '');
  addTextSection("IX. Bibliografía General", generalBibText);

  // Create Sheet
  const ws = XLSX.utils.aoa_to_sheet(rows);
  ws['!merges'] = merges;
  
  // Set Column Widths (Approximation)
  ws['!cols'] = [
      { wch: 25 }, // A (Labels)
      { wch: 20 }, // B
      { wch: 15 }, // C (Labels short)
      { wch: 20 }, // D
      { wch: 15 }, // E
      { wch: 20 }, // F
  ];

  const workbook = XLSX.utils.book_new();
  XLSX.utils.book_append_sheet(workbook, ws, "Plan Global");
  XLSX.writeFile(workbook, `Plan_Global_${plan.subject || 'Borrador'}.xlsx`);
};

export const downloadTemplate = () => {
    exportPlanToExcel(EMPTY_PLAN);
};

export const parseExcelToPlan = async (file: File): Promise<Partial<AcademicPlan>> => {
    // This is trickier now that the export format is complex. 
    // For this demo, we will rely on a simpler parsing strategy:
    // We look for the Label keywords in column A/C/E and grab the next column value.
    // NOTE: This assumes the user uploads a file generated by *this* specific new format.
    
    return new Promise((resolve, reject) => {
        const reader = new FileReader();
        reader.onload = (e) => {
            try {
                const data = e.target?.result;
                const workbook = XLSX.read(data, { type: 'binary' });
                const ws = workbook.Sheets[workbook.SheetNames[0]]; // Assume first sheet
                const json: any[][] = XLSX.utils.sheet_to_json(ws, { header: 1 });

                const newPlan: Partial<AcademicPlan> = { ...EMPTY_PLAN };
                
                const findValue = (label: string): string => {
                    for(let r=0; r<json.length; r++) {
                        const row = json[r];
                        if (!row) continue;
                        for(let c=0; c<row.length; c++) {
                            if(String(row[c]).includes(label)) {
                                // Return next cell, or cell after next if merged visually?
                                // In the export, Value is usually Next Column.
                                return row[c+1] ? String(row[c+1]) : "";
                            }
                        }
                    }
                    return "";
                };

                newPlan.career = findValue("CARRERA");
                newPlan.subject = findValue("ASIGNATURA");
                newPlan.group = findValue("GRUPO");
                newPlan.sigla = findValue("SIGLA");
                newPlan.sisCode = findValue("COD (SIS)");
                newPlan.level = findValue("NIVEL");
                newPlan.prerequisites = findValue("PRE-REQUISITOS");
                // ... Map other basic fields ...
                
                resolve(newPlan);
            } catch (err) {
                reject(err);
            }
        };
        reader.readAsBinaryString(file);
    });
};