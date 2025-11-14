from rest_framework.decorators import api_view, permission_classes
from rest_framework.permissions import IsAuthenticated
from rest_framework.response import Response
from rest_framework import status
from .models import Listing

@api_view(['GET', 'POST'])
@permission_classes([IsAuthenticated])
def listing_view(request):
    if request.method == 'GET':
        listings = Listing.objects.all().values("id", "title", "description")
        return Response({"listings": list(listings)}, status=status.HTTP_200_OK)

    elif request.method == 'POST':
        title = request.data.get("title")
        description = request.data.get("description")
        if not title or not description:
            return Response({"error": "Title and description are required"}, status=status.HTTP_400_BAD_REQUEST)

        listing = Listing.objects.create(title=title, description=description)
        return Response({"message": "Listing created", "id": listing.id}, status=status.HTTP_201_CREATED)


@api_view(['PUT', 'DELETE'])
@permission_classes([IsAuthenticated])
def delete_listing(request, pk):
    try:
        listing = Listing.objects.get(pk=pk)
    except Listing.DoesNotExist:
        return Response({"error": "Listing not found"}, status=status.HTTP_404_NOT_FOUND)

    if request.method == 'PUT':
        title = request.data.get("title")
        description = request.data.get("description")

        if not title or not description:
            return Response({"error": "Both title and description are required"}, status=status.HTTP_400_BAD_REQUEST)

        listing.title = title
        listing.description = description
        listing.save()
        return Response({"message": "Listing updated successfully"}, status=status.HTTP_200_OK)

    elif request.method == 'DELETE':
        listing.delete()
        return Response({"message": "Listing deleted"}, status=status.HTTP_200_OK)