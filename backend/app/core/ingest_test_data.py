"""
Script to ingest test data into Weaviate
"""
import os
import sys
from dotenv import load_dotenv

# Load environment variables
dotenv_path = os.path.join(os.path.dirname(os.path.dirname(os.path.dirname(os.path.dirname(__file__)))), '.env')
load_dotenv(dotenv_path)

from .ingest import ingest_text

def ingest_sample_data():
    """
    Ingest some sample test data for testing
    """
    sample_text = """
    # Artificial Intelligence
    
    Artificial intelligence (AI) is intelligence demonstrated by machines, as opposed to intelligence displayed by animals including humans. 
    AI research has been defined as the field of study of intelligent agents, which refers to any system that perceives its environment and takes actions that maximize its chance of achieving its goals.
    
    The term "artificial intelligence" had previously been used to describe machines that mimic and display "human" cognitive skills that are associated with the human mind, 
    such as "learning" and "problem-solving". This definition has since been rejected by major AI researchers who now describe AI in terms of rationality and acting rationally, 
    which does not limit how intelligence can be articulated.
    
    ## Machine Learning
    
    Machine learning (ML) is a field of inquiry devoted to understanding and building methods that 'learn', that is, methods that leverage data to improve performance on some set of tasks. 
    It is seen as a part of artificial intelligence. Machine learning algorithms build a model based on sample data, known as training data, in order to make predictions or decisions 
    without being explicitly programmed to do so.
    
    ## Large Language Models
    
    A large language model (LLM) is a language model consisting of a neural network with many parameters, trained on large quantities of text. 
    LLMs were first developed around 2018 and perform well at a range of natural language processing tasks such as question answering, machine translation, 
    reading comprehension, summarization, and others.
    """
    
    ingest_text(source_id="sample1", title="AI Overview", text=sample_text)
    
    return {"status": "success", "message": "Sample data ingested"}

if __name__ == "__main__":
    ingest_sample_data()
