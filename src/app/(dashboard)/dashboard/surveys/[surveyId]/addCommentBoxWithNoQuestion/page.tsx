import QuestionForm from "@/modules/survey/components/QuestionForm";

interface PageProps {
    params:{
        surveyId:string;
    }
}

export default async function AddCommentBoxWithNoQuestion({params}:PageProps){
    const {surveyId}=await params;
    return(
        <div>
            
            <QuestionForm surveyId={surveyId}/>
        </div>

    );
}