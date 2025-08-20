"""
Script to ingest educational content for the intelligent tutoring system
"""
import os
from dotenv import load_dotenv
import sys
from pathlib import Path
import tempfile

# Add the parent directory to sys.path to import app modules
sys.path.append(str(Path(__file__).parent.parent))

# Load environment variables
load_dotenv()

from app.core.ingest import ingest_text, ingest_pdf
from app.core.weaviate_client import get_client
from app.core.schema import ensure_schema
from app.utils.pdf_processor import extract_text_from_pdf

# Math content
MATH_ALGEBRA = """
# Algebra Fundamentals

Algebra is a branch of mathematics dealing with symbols and the rules for manipulating these symbols. In elementary algebra, those symbols (today written as Latin and Greek letters) represent quantities without fixed values, known as variables. Just as sentences describe relationships between specific words, in algebra, equations describe relationships between variables.

## Key Concepts

### Variables and Constants
A variable is a symbol that represents a number in an expression or a relationship. It is usually a letter like x, y, or z. A constant is a value that doesn't change, like the number 5.

### Expressions
An algebraic expression is a combination of variables, numbers, and operations. Examples include 3x + 2, y² - 4y + 7, and z/(z+1).

### Equations
An equation states that two expressions are equal. For example, x + 3 = 7 is an equation stating that the expression x + 3 equals 7.

### Solving Equations
To solve an equation means to find the value(s) of the variable(s) that make the equation true. For x + 3 = 7, the solution is x = 4 because 4 + 3 = 7.

## Basic Operations

### Addition and Subtraction
When adding or subtracting like terms (terms with the same variables raised to the same powers), combine their coefficients:
- 3x + 2x = 5x
- 7y - 3y = 4y

### Multiplication
When multiplying algebraic expressions:
- Multiply each term in the first expression by each term in the second
- Combine like terms if possible
Example: (x + 2)(x + 3) = x² + 3x + 2x + 6 = x² + 5x + 6

### Division
Algebraic division often involves factoring the numerator and denominator and canceling common factors.

## Linear Equations
A linear equation is an equation where each term is either a constant or the product of a constant and a single variable raised to the power of 1.

General form: ax + b = 0, where a and b are constants and a ≠ 0.

### Solving Linear Equations
1. Simplify both sides by combining like terms
2. Move all variable terms to one side
3. Move all constant terms to the other side
4. Divide both sides by the coefficient of the variable

Example: Solve 3x - 4 = 8
3x - 4 + 4 = 8 + 4 (Add 4 to both sides)
3x = 12 (Simplify)
x = 4 (Divide both sides by 3)

## Quadratic Equations
A quadratic equation has the general form: ax² + bx + c = 0, where a, b, and c are constants and a ≠ 0.

### Solving Quadratic Equations
Methods include:
1. Factoring
2. Completing the square
3. Using the quadratic formula: x = (-b ± √(b² - 4ac)) / 2a

Example using factoring: Solve x² + 5x + 6 = 0
x² + 5x + 6 = 0
(x + 2)(x + 3) = 0
x + 2 = 0 or x + 3 = 0
x = -2 or x = -3
"""

MATH_CALCULUS = """
# Introduction to Calculus

Calculus is a branch of mathematics that studies continuous change. It has two main branches: differential calculus (concerning rates of change and slopes of curves) and integral calculus (concerning accumulation of quantities and the areas under and between curves).

## Limits

A limit is the value that a function approaches as the input approaches some value. Limits are essential to calculus and are used to define continuity, derivatives, and integrals.

Notation: lim(x→a) f(x) = L means that f(x) approaches L as x approaches a.

### Properties of Limits
- lim(x→a) [f(x) + g(x)] = lim(x→a) f(x) + lim(x→a) g(x)
- lim(x→a) [f(x) × g(x)] = lim(x→a) f(x) × lim(x→a) g(x)
- lim(x→a) [f(x) / g(x)] = lim(x→a) f(x) / lim(x→a) g(x), provided lim(x→a) g(x) ≠ 0

## Derivatives

The derivative of a function represents its rate of change. It measures how much the output of a function changes as the input changes.

Notation: If y = f(x), then the derivative is written as dy/dx or f'(x).

### Rules of Differentiation
- Constant Rule: d/dx (c) = 0
- Power Rule: d/dx (x^n) = n·x^(n-1)
- Sum Rule: d/dx [f(x) + g(x)] = f'(x) + g'(x)
- Product Rule: d/dx [f(x)·g(x)] = f'(x)·g(x) + f(x)·g'(x)
- Quotient Rule: d/dx [f(x)/g(x)] = [f'(x)·g(x) - f(x)·g'(x)] / [g(x)]²
- Chain Rule: d/dx [f(g(x))] = f'(g(x))·g'(x)

### Applications of Derivatives
1. Finding the slope of a tangent line to a curve at a point
2. Calculating rates of change
3. Determining the maximum and minimum values of a function
4. Solving optimization problems
5. Approximating function values using linearization

## Integrals

Integration is the reverse process of differentiation. It's used to find the accumulation of quantities and areas under curves.

Notation: ∫f(x)dx represents the indefinite integral of f(x).

### Types of Integrals
- Indefinite Integrals: ∫f(x)dx = F(x) + C, where F'(x) = f(x) and C is a constant
- Definite Integrals: ∫[a,b]f(x)dx represents the area under the curve y = f(x) from x = a to x = b

### Basic Integration Rules
- ∫x^n dx = x^(n+1)/(n+1) + C, for n ≠ -1
- ∫e^x dx = e^x + C
- ∫(1/x) dx = ln|x| + C
- ∫sin(x) dx = -cos(x) + C
- ∫cos(x) dx = sin(x) + C

### Applications of Integrals
1. Finding areas between curves
2. Calculating volumes of solids of revolution
3. Determining the work done by a force
4. Computing the center of mass of an object
5. Solving differential equations

## Fundamental Theorem of Calculus

The Fundamental Theorem of Calculus connects differentiation and integration. It states that:

1. If f is continuous on [a, b] and F is an antiderivative of f, then ∫[a,b]f(x)dx = F(b) - F(a)
2. If f is continuous on an interval containing a, then d/dx[∫[a,x]f(t)dt] = f(x)

This theorem provides a practical way to evaluate definite integrals without using the limit definition.
"""

SCIENCE_PHYSICS = """
# Introduction to Physics

Physics is the natural science that studies matter, its motion and behavior through space and time, and the related entities of energy and force. It is one of the most fundamental scientific disciplines, with its main goal being to understand how the universe behaves.

## Classical Mechanics

Classical mechanics describes the motion of macroscopic objects, from projectiles to parts of machinery, and astronomical objects, such as spacecraft, planets, stars, and galaxies.

### Newton's Laws of Motion

1. **First Law (Law of Inertia)**: An object at rest stays at rest, and an object in motion stays in motion with the same speed and in the same direction unless acted upon by an unbalanced force.

2. **Second Law**: The acceleration of an object is directly proportional to the net force acting on it and inversely proportional to its mass. F = ma.

3. **Third Law**: For every action, there is an equal and opposite reaction.

### Kinematics

Kinematics is the branch of classical mechanics that describes the motion of points, bodies, and systems of bodies without considering the forces that cause them to move.

Key equations:
- v = v₀ + at (velocity)
- x = x₀ + v₀t + ½at² (position)
- v² = v₀² + 2a(x - x₀) (velocity-position relation)

### Work and Energy

Work is the energy transferred to or from an object via the application of force along a displacement. W = F·d·cos(θ).

Energy comes in different forms:
- Kinetic Energy: Energy of motion. KE = ½mv²
- Potential Energy: Energy of position or configuration
  - Gravitational Potential Energy: PE = mgh
  - Elastic Potential Energy: PE = ½kx²

The Law of Conservation of Energy states that energy cannot be created or destroyed, only transferred or transformed from one form to another.

## Thermodynamics

Thermodynamics is the branch of physics that deals with heat, work, and temperature, and their relation to energy, radiation, and physical properties of matter.

### Laws of Thermodynamics

1. **Zeroth Law**: If two systems are each in thermal equilibrium with a third system, they are in thermal equilibrium with each other.

2. **First Law**: Energy cannot be created or destroyed, only transferred or transformed. ΔU = Q - W.

3. **Second Law**: The entropy of an isolated system not in equilibrium will tend to increase over time, approaching a maximum value.

4. **Third Law**: As the temperature approaches absolute zero, the entropy of a system approaches a constant minimum.

### Heat Transfer

Heat can be transferred through:
- Conduction: Direct contact
- Convection: Through a fluid medium
- Radiation: Through electromagnetic waves

## Electromagnetism

Electromagnetism is the study of the electromagnetic force, one of the four fundamental forces of nature. It includes electricity, magnetism, and electromagnetic waves.

### Electric Fields and Forces

Electric charge is a fundamental property of matter. Like charges repel, unlike charges attract.

Coulomb's Law: F = k(q₁q₂/r²)

Electric fields are created by electric charges and exert forces on other charges. E = F/q.

### Magnetic Fields and Forces

Magnetic fields are created by moving electric charges and magnetic materials.

The magnetic force on a moving charge is F = qv×B.

### Electromagnetic Waves

Electromagnetic waves are synchronized oscillations of electric and magnetic fields that propagate at the speed of light. The electromagnetic spectrum includes radio waves, microwaves, infrared, visible light, ultraviolet, X-rays, and gamma rays.

## Modern Physics

Modern physics includes quantum mechanics and relativity, theories that address phenomena not explained by classical physics.

### Quantum Mechanics

Quantum mechanics is a fundamental theory in physics that provides a description of the physical properties of nature at the scale of atoms and subatomic particles.

Key concepts:
- Wave-Particle Duality
- Uncertainty Principle
- Quantization of Energy
- Probability and Wave Functions

### Theory of Relativity

Einstein's theories of relativity describe the relationship between space, time, and gravity.

- Special Relativity: Deals with the relationship between space and time for objects moving at constant velocities.
  - Time Dilation
  - Length Contraction
  - Mass-Energy Equivalence (E = mc²)

- General Relativity: Explains gravity as a curvature of spacetime caused by mass and energy.
"""

COMPUTER_SCIENCE_PROGRAMMING = """
# Introduction to Programming

Programming is the process of creating a set of instructions that tell a computer how to perform a task. Programming can be done using a variety of computer programming languages, such as JavaScript, Python, and C++.

## Basic Concepts

### Variables and Data Types

Variables are used to store information to be referenced and manipulated in a computer program. They also provide a way of labeling data with a descriptive name, so our programs can be understood more clearly by the reader and ourselves.

Common data types include:
- **Integers**: Whole numbers without decimals (e.g., 42, -7)
- **Floating-point numbers**: Numbers with decimal points (e.g., 3.14, -0.001)
- **Strings**: Sequences of characters (e.g., "Hello, World!")
- **Booleans**: True or false values
- **Lists/Arrays**: Collections of items
- **Dictionaries/Objects**: Collections of key-value pairs

### Control Structures

Control structures dictate how the flow of control moves through a program.

#### Conditional Statements
```python
if condition:
    # code to execute if condition is true
elif another_condition:
    # code to execute if another_condition is true
else:
    # code to execute if all conditions are false
```

#### Loops
```python
# For loop
for item in collection:
    # code to execute for each item

# While loop
while condition:
    # code to execute while condition is true
```

### Functions

Functions are reusable blocks of code that perform a specific task.

```python
def greet(name):
    return f"Hello, {name}!"

message = greet("Alice")
print(message)  # Output: Hello, Alice!
```

## Object-Oriented Programming (OOP)

OOP is a programming paradigm based on the concept of "objects", which can contain data and code: data in the form of fields (often known as attributes or properties), and code in the form of procedures (often known as methods).

### Classes and Objects

A class is a blueprint for creating objects. An object is an instance of a class.

```python
class Dog:
    def __init__(self, name, age):
        self.name = name
        self.age = age
    
    def bark(self):
        return f"{self.name} says Woof!"

my_dog = Dog("Rex", 3)
print(my_dog.bark())  # Output: Rex says Woof!
```

### Inheritance

Inheritance allows a class to inherit attributes and methods from another class.

```python
class Animal:
    def __init__(self, name, age):
        self.name = name
        self.age = age
    
    def speak(self):
        pass

class Dog(Animal):
    def speak(self):
        return f"{self.name} says Woof!"

class Cat(Animal):
    def speak(self):
        return f"{self.name} says Meow!"

my_dog = Dog("Rex", 3)
my_cat = Cat("Whiskers", 2)

print(my_dog.speak())  # Output: Rex says Woof!
print(my_cat.speak())  # Output: Whiskers says Meow!
```

## Algorithms and Data Structures

Algorithms are step-by-step procedures for solving problems, while data structures are ways of organizing and storing data.

### Common Algorithms

- **Sorting**: Arranging items in a certain order (e.g., Bubble Sort, Merge Sort, Quick Sort)
- **Searching**: Finding an item in a collection (e.g., Linear Search, Binary Search)
- **Graph Algorithms**: Algorithms that work on graphs (e.g., Breadth-First Search, Depth-First Search, Dijkstra's Algorithm)

### Common Data Structures

- **Arrays**: Contiguous memory locations
- **Linked Lists**: Nodes connected through references
- **Stacks**: Last In, First Out (LIFO)
- **Queues**: First In, First Out (FIFO)
- **Trees**: Hierarchical structure with a root node and child nodes
- **Graphs**: Collection of nodes connected by edges
- **Hash Tables**: Key-value store using a hash function

## Software Development Process

The software development process involves several phases:

1. **Requirements Analysis**: Understanding what the software should do
2. **Design**: Planning the solution
3. **Implementation**: Writing the code
4. **Testing**: Verifying that the software works as expected
5. **Deployment**: Making the software available to users
6. **Maintenance**: Fixing bugs and adding features after deployment

## Best Practices

- **Code Readability**: Write code that is easy to read and understand
- **Documentation**: Document your code to explain how it works
- **Testing**: Write tests to ensure your code works correctly
- **Version Control**: Use systems like Git to track changes to your code
- **Debugging**: Systematically find and fix bugs in your code
- **Code Reviews**: Have others review your code for quality and correctness
"""

def create_sample_pdf(content, filename, subject=None):
    """Create a sample PDF file with the given content"""
    try:
        import pypdf
        from pypdf import PdfWriter, PdfReader
        from reportlab.pdfgen import canvas
        from reportlab.lib.pagesizes import letter
        from io import BytesIO
        
        # Create PDF content using ReportLab
        buffer = BytesIO()
        c = canvas.Canvas(buffer, pagesize=letter)
        
        # Split content into lines and write to PDF
        y_position = 750  # Starting position from top
        for line in content.split('\n'):
            if line.startswith('# '):  # Main heading
                c.setFont("Helvetica-Bold", 16)
                line = line.replace('# ', '')
            elif line.startswith('## '):  # Subheading
                c.setFont("Helvetica-Bold", 14)
                line = line.replace('## ', '')
            elif line.startswith('### '):  # Sub-subheading
                c.setFont("Helvetica-Bold", 12)
                line = line.replace('### ', '')
            else:
                c.setFont("Helvetica", 10)
            
            # Check if we need a new page
            if y_position < 50:
                c.showPage()
                y_position = 750
            
            # Write line to PDF
            c.drawString(50, y_position, line[:90])  # Limit line length
            y_position -= 12  # Move to next line
        
        c.showPage()
        c.save()
        
        # Create PDF file
        buffer.seek(0)
        output_pdf = PdfWriter()
        
        # Add metadata
        output_pdf.add_page(PdfReader(buffer).pages[0])
        output_pdf.add_metadata({
            "/Title": filename.replace('.pdf', ''),
            "/Author": "Intelligent Tutoring System",
            "/Subject": subject or "Educational Content"
        })
        
        # Save the PDF to disk
        with open(filename, "wb") as f:
            output_pdf.write(f)
        
        print(f"✅ Created sample PDF: {filename}")
        return True
    except Exception as e:
        print(f"❌ Error creating sample PDF: {str(e)}")
        return False

def ingest_educational_content():
    """Ingest educational content for the tutoring system"""
    try:
        client = get_client()
        ensure_schema(client)
        
        # Ingest math content
        print("Ingesting Algebra content...")
        ingest_text(
            source_id="math_algebra", 
            title="Algebra Fundamentals", 
            text=MATH_ALGEBRA,
            subject="mathematics"
        )
        
        print("Ingesting Calculus content...")
        ingest_text(
            source_id="math_calculus", 
            title="Introduction to Calculus", 
            text=MATH_CALCULUS,
            subject="mathematics"
        )
        
        # Ingest science content
        print("Ingesting Physics content...")
        ingest_text(
            source_id="science_physics", 
            title="Introduction to Physics", 
            text=SCIENCE_PHYSICS,
            subject="science"
        )
        
        # Ingest computer science content
        print("Ingesting Programming content...")
        ingest_text(
            source_id="cs_programming", 
            title="Introduction to Programming", 
            text=COMPUTER_SCIENCE_PROGRAMMING,
            subject="computer_science"
        )
        
        # Create and ingest a sample PDF file
        try:
            # Create temporary directory for PDFs
            pdf_dir = Path(__file__).parent / "sample_pdfs"
            pdf_dir.mkdir(exist_ok=True)
            
            # Create a sample PDF for testing
            pdf_path = pdf_dir / "quantum_physics.pdf"
            create_sample_pdf(
                content="# Quantum Physics\n\nQuantum physics is the study of matter and energy at its most fundamental level. It explains the behavior of matter and its interactions with energy on the scale of atoms and subatomic particles.\n\n## Key Concepts\n\n### Wave-Particle Duality\nQuantum objects can behave as both particles and waves.\n\n### Uncertainty Principle\nThere is a fundamental limit to the precision with which complementary variables can be measured.\n\n### Quantum Entanglement\nParticles can become correlated in such a way that the quantum state of each particle cannot be described independently.",
                filename=str(pdf_path),
                subject="science"
            )
            
            # Process and ingest the PDF
            if pdf_path.exists():
                print(f"Processing sample PDF: {pdf_path}")
                pdf_text = extract_text_from_pdf(str(pdf_path))
                
                pdf_data = {
                    "source_id": "science_quantum_physics",
                    "title": "Quantum Physics",
                    "text": pdf_text,
                    "subject": "science",
                    "filename": pdf_path.name
                }
                
                ingest_result = ingest_pdf(pdf_data)
                print(f"PDF Ingestion result: {ingest_result['status']} - {ingest_result['message']}")
        except Exception as pdf_err:
            print(f"Error during PDF processing: {str(pdf_err)}")
        
        print("✅ Successfully ingested educational content!")
        return True
    
    except Exception as e:
        print(f"❌ Error ingesting educational content: {str(e)}")
        return False

if __name__ == "__main__":
    ingest_educational_content()
