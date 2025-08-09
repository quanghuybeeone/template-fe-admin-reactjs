import { useLoading } from "../../hooks/useLoading"

export const LoadingOverlay = () => {
  const { isLoading } = useLoading()
  console.log("LoadingOverlay isLoading:", isLoading)
  return isLoading ? (
    <div className="fixed inset-0 bg-black/30 flex items-center justify-center text-white text-xl">
      Loading...
    </div>
  ) : null
}