import { useQuery, useMutation } from "@tanstack/react-query";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Separator } from "@/components/ui/separator";
import { apiRequest, queryClient } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";
import Header from "@/components/Header";
import type { Order } from "@shared/schema";
import { Package, Calendar, MapPin, Phone } from "lucide-react";

const ORDER_STATUSES = [
  { value: "new", label: "Order Received" },
  { value: "assembling", label: "Assembling PC" },
  { value: "shipped", label: "Shipped" },
  { value: "delivered", label: "Delivered" },
  { value: "completed", label: "Completed" },
];

const DATE_FILTERS = [
  { value: "all", label: "All Time" },
  { value: "today", label: "Today" },
  { value: "week", label: "Last 7 Days" },
  { value: "month", label: "Last 30 Days" },
];

export default function AdminOrders() {
  const { toast } = useToast();
  const [filterStatus, setFilterStatus] = useState<string>("all");
  const [filterDate, setFilterDate] = useState<string>("all");

  const { data: orders = [], isLoading } = useQuery<Order[]>({
    queryKey: ["/api/admin/orders"],
  });

  const updateStatusMutation = useMutation({
    mutationFn: async ({ id, status }: { id: number; status: string }) =>
      apiRequest("PATCH", `/api/orders/${id}/status`, { status }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/admin/orders"] });
      toast({
        title: "Status updated",
        description: "Order status has been updated successfully",
      });
    },
    onError: () => {
      toast({
        title: "Error",
        description: "Failed to update order status",
        variant: "destructive",
      });
    },
  });

  const filteredOrders = orders.filter((order) => {
    const statusMatch = filterStatus === "all" || order.status === filterStatus;
    
    let dateMatch = true;
    if (filterDate !== "all") {
      const orderDate = new Date(order.createdAt);
      const now = new Date();
      const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
      
      if (filterDate === "today") {
        dateMatch = orderDate >= today;
      } else if (filterDate === "week") {
        const weekAgo = new Date(today);
        weekAgo.setDate(weekAgo.getDate() - 7);
        dateMatch = orderDate >= weekAgo;
      } else if (filterDate === "month") {
        const monthAgo = new Date(today);
        monthAgo.setDate(monthAgo.getDate() - 30);
        dateMatch = orderDate >= monthAgo;
      }
    }
    
    return statusMatch && dateMatch;
  });

  const getStatusBadgeVariant = (status: string) => {
    if (status === "completed") return "default";
    if (status === "new") return "secondary";
    return "outline";
  };

  return (
    <div className="min-h-screen bg-muted/30">
      <Header />
      <div className="container px-4 py-12 max-w-6xl">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="font-heading text-3xl font-bold mb-2">Order Management</h1>
            <p className="text-muted-foreground">
              Manage and track all customer orders ({filteredOrders.length} {filterStatus !== "all" || filterDate !== "all" ? "filtered" : "total"})
            </p>
          </div>
          <div className="flex gap-2">
            <Select value={filterDate} onValueChange={setFilterDate}>
              <SelectTrigger className="w-48" data-testid="select-filter-date">
                <SelectValue placeholder="Filter by date" />
              </SelectTrigger>
              <SelectContent>
                {DATE_FILTERS.map((filter) => (
                  <SelectItem key={filter.value} value={filter.value}>
                    {filter.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            <Select value={filterStatus} onValueChange={setFilterStatus}>
              <SelectTrigger className="w-48" data-testid="select-filter-status">
                <SelectValue placeholder="Filter by status" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Statuses</SelectItem>
                {ORDER_STATUSES.map((status) => (
                  <SelectItem key={status.value} value={status.value}>
                    {status.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </div>

        {isLoading && (
          <Card className="p-12 text-center">
            <p className="text-muted-foreground">Loading orders...</p>
          </Card>
        )}

        {!isLoading && filteredOrders.length === 0 && (
          <Card className="p-12 text-center">
            <Package className="h-12 w-12 mx-auto text-muted-foreground mb-4" />
            <h2 className="text-xl font-bold mb-2">No Orders Found</h2>
            <p className="text-muted-foreground">
              {filterStatus === "all" && filterDate === "all"
                ? "No orders have been placed yet" 
                : "No orders match the selected filters"}
            </p>
            {(filterStatus !== "all" || filterDate !== "all") && (
              <Button 
                variant="outline" 
                onClick={() => {
                  setFilterStatus("all");
                  setFilterDate("all");
                }} 
                className="mt-4"
              >
                Clear Filters
              </Button>
            )}
          </Card>
        )}

        <div className="space-y-4">
          {filteredOrders.map((order) => (
            <Card key={order.id} className="p-6" data-testid={`order-card-${order.id}`}>
              <div className="flex items-start justify-between mb-4">
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <h3 className="font-heading text-lg font-bold">
                      Order #{order.orderId}
                    </h3>
                    <Badge variant={getStatusBadgeVariant(order.status)}>
                      {ORDER_STATUSES.find((s) => s.value === order.status)?.label || order.status}
                    </Badge>
                  </div>
                  <div className="flex items-center gap-4 text-sm text-muted-foreground">
                    <div className="flex items-center gap-1">
                      <Calendar className="h-3 w-3" />
                      {new Date(order.createdAt).toLocaleDateString("en-DZ", {
                        year: "numeric",
                        month: "short",
                        day: "numeric",
                      })}
                    </div>
                    <div className="flex items-center gap-1">
                      <MapPin className="h-3 w-3" />
                      {order.wilaya}
                    </div>
                    <div className="flex items-center gap-1">
                      <Phone className="h-3 w-3" />
                      {order.customerPhone}
                    </div>
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-2xl font-bold text-primary">
                    {order.total.toLocaleString()} DZD
                  </div>
                  <div className="text-xs text-muted-foreground">
                    {order.deliveryMethod === "delivery" ? "Home Delivery" : "Store Pickup"}
                  </div>
                </div>
              </div>

              <Separator className="my-4" />

              <div className="flex items-center justify-between">
                <div>
                  <div className="text-sm font-medium mb-1">{order.customerName}</div>
                  <div className="text-sm text-muted-foreground">{order.address}</div>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-sm text-muted-foreground">Update Status:</span>
                  <Select
                    value={order.status}
                    onValueChange={(status) =>
                      updateStatusMutation.mutate({ id: order.id, status })
                    }
                    disabled={updateStatusMutation.isPending}
                  >
                    <SelectTrigger className="w-48" data-testid={`select-status-${order.id}`}>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {ORDER_STATUSES.map((status) => (
                        <SelectItem key={status.value} value={status.value}>
                          {status.label}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
}
