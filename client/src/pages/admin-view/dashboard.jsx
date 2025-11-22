import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Button } from "@/components/ui/button";
import ProductImageUpload from "@/components/admin-view/image-upload";
import { addFeatureImage, getFeatureImages } from "@/store/common-slice";
import DashboardBg from "@/assets/images/dashboard.jpg";

function AdminDashboard() {
  const [imageFile, setImageFile] = useState(null);
  const [uploadedImageUrl, setUploadedImageUrl] = useState("");
  const [imageLoadingState, setImageLoadingState] = useState(false);

  const dispatch = useDispatch();
  const { featureImageList = [] } = useSelector(
    (state) => state.commonFeature || {}
  );

  function handleUploadFeatureImage() {
    if (!uploadedImageUrl) return;
    dispatch(addFeatureImage(uploadedImageUrl)).then((data) => {
      if (data?.payload?.success) {
        dispatch(getFeatureImages());
        setImageFile(null);
        setUploadedImageUrl("");
      }
    });
  }

  useEffect(() => {
    dispatch(getFeatureImages());
  }, [dispatch]);

  return (
    <div className="min-h-screen bg-gray-100">
      <div
        className="w-full h-64 bg-cover bg-center flex items-center justify-center rounded-lg shadow-md mb-8"
        style={{ backgroundImage: `url(${DashboardBg})` }}
      >
        <h1 className="text-3xl sm:text-4xl font-bold text-white bg-opacity-40 px-4 py-2 rounded">
         
        </h1>
      </div>

      <div className="container mx-auto px-4">
        <div className="bg-white shadow-md rounded-lg p-6 mb-8">
          <h2 className="text-xl font-semibold mb-4">Upload New Feature Image</h2>
          <ProductImageUpload
            imageFile={imageFile}
            setImageFile={setImageFile}
            uploadedImageUrl={uploadedImageUrl}
            setUploadedImageUrl={setUploadedImageUrl}
            setImageLoadingState={setImageLoadingState}
            imageLoadingState={imageLoadingState}
            isCustomStyling={true}
          />
          <Button
            onClick={handleUploadFeatureImage}
            className="mt-4 bg-blue-600 hover:bg-blue-700 text-white"
          >
            Upload
          </Button>
        </div>

        <div>
          <h2 className="text-xl font-semibold mb-4">Uploaded Feature Images</h2>
          {featureImageList.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {featureImageList.map((featureImgItem) => (
                <div
                  key={featureImgItem._id}
                  className="bg-white shadow-lg rounded-lg overflow-hidden hover:shadow-xl transition-shadow duration-300"
                >
                  <img
                    src={featureImgItem.image}
                    alt="Feature"
                    className="w-full h-64 object-cover"
                  />
                  <div className="p-4 flex justify-between items-center">
                    <p className="font-medium text-gray-700">Feature Image</p>
                    <p className="text-sm text-gray-500">
                      {new Date(featureImgItem.createdAt).toLocaleDateString()}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <p className="text-center text-gray-500 mt-6">
              No feature images uploaded yet.
            </p>
          )}
        </div>
      </div>
    </div>
  );
}

export default AdminDashboard;
