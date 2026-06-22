    "use client";

    import { useState, useMemo, useEffect } from "react";
    import { useSurveys } from "./hooks/useSurvey";
    import SurveysHeader from "./components/molecules/SurveysHeader";
    import SurveysBar from "./components/molecules/SurveysBar";
    import SurveyCard from "./components/organisms/SurveyCard";
    import { useDeleteSurveys } from "./hooks/useDeleteSurveys";
    import { useRouter } from "next/navigation";
    import { usePublishSurvey } from "./hooks/usePublishSurvey";
    import Pagination from "./components/molecules/Pagination";
import SurveyCardSkeleton from "./components/molecules/SurveyCardSkeleton";

    export default function SurveysPageTemplate() {
    const { surveys, isLoading, isError } = useSurveys();

    const [activeFilter, setActiveFilter] = useState("All");
    const [searchQuery, setSearchQuery] = useState("");
    const [sortOrder, setSortOrder] = useState("newest");

    const { mutate: deleteSurvey } = useDeleteSurveys();
    const { mutate: publishSurvey } = usePublishSurvey();

    const router = useRouter();

    const ITEMS_PER_PAGE = 6;
    const [currentPage, setCurrentPage] = useState(1);

    const filteredSurveys = useMemo(() => {
        let result = surveys;

        // 1. filter by status
        if (activeFilter !== "All") {
        result = result.filter(
            (survey) => survey.status === activeFilter.toLowerCase(),
        );
        }
        // 2. filter by search
        result = result.filter((survey) =>
        survey.title.toLowerCase().includes(searchQuery.toLowerCase()),
        );

        // 3. sort by date
        result = result.sort((a, b) => {
        if (sortOrder === "newest") {
            return (
            new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime()
            );
        } else {
            return (
            new Date(a.updatedAt).getTime() - new Date(b.updatedAt).getTime()
            );
        }
        });

        return result;
    }, [surveys, activeFilter, searchQuery, sortOrder]);

    useEffect(() => {
        setCurrentPage(1);
    }, [activeFilter, searchQuery, sortOrder]);

    const paginatedSurveys = filteredSurveys.slice(
        (currentPage - 1) * ITEMS_PER_PAGE,
        currentPage * ITEMS_PER_PAGE,
    );
    const totalPages = Math.ceil(filteredSurveys.length / ITEMS_PER_PAGE);

    return (
      <div className="flex flex-col gap-6 p-6">
        {/* header */}
        <SurveysHeader />
        {/* toolbar — what props does it need? */}
        <SurveysBar
          activeFilter={activeFilter}
          onFilterChange={setActiveFilter}
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
          sortOrder={sortOrder}
          onSortChange={setSortOrder}
        />
        {/* survey cards grid */}
        <div className="grid grid-cols-3 gap-6">
          {isLoading
            ? Array.from({ length: 6 }).map((_, i) => (
                <SurveyCardSkeleton key={i} />
              ))
            : paginatedSurveys.map((survey) => (
                <SurveyCard
                  key={survey.id}
                  survey={survey}
                  onDelete={() => deleteSurvey(survey.id)}
                  onEdit={() => {
                    router.push(`/dashboard/surveys/${survey.id}/edit`);
                  }}
                  onPreview={() =>
                    router.push(`/dashboard/surveys/${survey.id}/preview`)
                  }
                  onPublish={() => publishSurvey(survey.id)}
                  onCopyLink={() => {
                    if (survey.link) {
                      navigator.clipboard.writeText(survey.link);
                    }
                  }}
                  onShare={() => {
                    if (survey.link) {
                      navigator.clipboard.writeText(survey.link);
                    }
                  }}
                />
              ))}
        </div>

        <div className="flex justify-center">
          <Pagination
            currentPage={currentPage}
            totalPages={totalPages}
            onPageChange={setCurrentPage}
          />
        </div>
      </div>
    );
    }
